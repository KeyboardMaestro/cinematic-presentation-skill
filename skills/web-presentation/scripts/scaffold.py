#!/usr/bin/env python3
"""Copy the standalone starter into a new directory, without overwriting files."""
import argparse
from pathlib import Path
import shutil


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    destination = args.destination.expanduser().absolute()
    if destination.exists() or destination.is_symlink():
        parser.exit(2, f"Destination already exists: {destination}\n")
    source = Path(__file__).resolve().parents[1] / "assets" / "starter"
    shutil.copytree(source, destination)
    print(f"Created {destination}\nPreview: python3 -m http.server 8000 --directory '{destination}'")


if __name__ == "__main__":
    main()
