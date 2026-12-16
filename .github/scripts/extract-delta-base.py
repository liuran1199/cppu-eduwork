"""Prepare the previous release ZIP as a delta base.

`actions/download-artifact` for the windows-unsigned-zip artifact yields the
release ZIP itself (the electron zip). Some older artifacts are wrapped in an
outer zip that contains exactly that one file; handle both shapes.
"""
import glob
import os
import shutil
import sys
import zipfile


def main() -> int:
    src_dir, dst_dir = sys.argv[1], sys.argv[2]
    zips = sorted(glob.glob(os.path.join(src_dir, '*.zip')))
    if len(zips) != 1:
        raise SystemExit('expected exactly one artifact zip, got %r' % zips)
    source = zips[0]
    with zipfile.ZipFile(source) as z:
        names = z.namelist()
        inner = [n for n in names if n.lower().endswith('.zip')]
        if len(inner) == 1 and len(names) == 1:
            name = os.path.basename(inner[0])
            dst = os.path.join(dst_dir, name)
            with z.open(inner[0]) as src, open(dst, 'wb') as out:
                shutil.copyfileobj(src, out, 8 * 1024 * 1024)
        else:
            dst = os.path.join(dst_dir, os.path.basename(source))
            shutil.copyfile(source, dst)
    print('delta base:', dst, os.path.getsize(dst))
    return 0


if __name__ == '__main__':
    sys.exit(main())
