"""Rebuild the graphify code graph, name its communities and write the agent wiki.

Run through scripts/graph-refresh.sh (or `npm run graph`), which uses the Python
that graphify is installed with. Outputs land in graphify-out/:
graph.json, GRAPH_REPORT.md, graph.html and wiki/ (index.md is the entry point).
"""

import json
import subprocess
import sys
from pathlib import Path

from graphify.analyze import god_nodes
from graphify.build import build_from_json
from graphify.cluster import community_member_sigs
from graphify.wiki import to_wiki

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "graphify-out"


def run(*args: str) -> None:
    subprocess.run(["graphify", *args], cwd=ROOT, check=True, stdout=subprocess.DEVNULL)


def load(name: str) -> dict:
    return json.loads((OUT / name).read_text(encoding="utf-8"))


def name_communities() -> None:
    """Label each community by the first key file it contains (scripts/graph-labels.json).

    The labels are saved with graphify's membership signatures so `cluster-only`
    keeps them; communities with no key file keep graphify's hub-based name.
    """
    by_file = {
        k: v
        for k, v in json.loads((ROOT / "scripts/graph-labels.json").read_text(encoding="utf-8")).items()
        if not k.startswith("_")
    }
    nodes = {n["id"]: n for n in load("graph.json")["nodes"]}
    communities = {int(k): v for k, v in load(".graphify_analysis.json")["communities"].items()}
    current = {int(k): v for k, v in load(".graphify_labels.json").items()} if (OUT / ".graphify_labels.json").exists() else {}

    labels: dict[int, str] = {}
    used: set[str] = set()
    for cid, members in sorted(communities.items()):
        files = {nodes[m].get("source_file", "") for m in members if m in nodes}
        match = next((label for f, label in by_file.items() if f in files and label not in used), None)
        labels[cid] = match or current.get(cid) or f"Community {cid}"
        used.add(labels[cid])

    (OUT / ".graphify_labels.json").write_text(
        json.dumps({str(k): v for k, v in labels.items()}, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    (OUT / ".graphify_labels.json.sig").write_text(
        json.dumps({str(k): v for k, v in community_member_sigs(communities).items()}), encoding="utf-8"
    )


def write_wiki() -> int:
    graph = load("graph.json")
    analysis = load(".graphify_analysis.json")
    labels = {int(k): v for k, v in load(".graphify_labels.json").items()}
    G = build_from_json(graph, directed=bool(graph.get("directed", False)))
    communities = {int(k): v for k, v in analysis["communities"].items()}
    cohesion = {int(k): v for k, v in analysis.get("cohesion", {}).items()}
    return to_wiki(
        G, communities, OUT / "wiki",
        community_labels=labels, cohesion=cohesion, god_nodes_data=god_nodes(G),
    )


def main() -> int:
    run("update", ".")
    # Cluster once so community ids are final, name them, then cluster again:
    # the second pass finds the same communities, keeps the names (their
    # membership signatures match) and writes them into the report and HTML.
    run("cluster-only", ".", "--no-label")
    name_communities()
    run("cluster-only", ".", "--no-label")
    articles = write_wiki()
    report = (OUT / "GRAPH_REPORT.md").read_text(encoding="utf-8")
    summary = next((l for l in report.splitlines() if "nodes ·" in l), "").strip("- ")
    print(f"graph: {summary}")
    print(f"wiki: {articles} articles in graphify-out/wiki/ (start at index.md)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
