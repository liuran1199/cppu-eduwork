"""Extract the inner electron ZIP from a downloaded windows-unsigned-zip artifact."""
import glob
import os
import shutil
import sys
import zipfile


def main() -> int:
    src_dir, dst_dir = sys.argv[1], sys.argv[2]
    outer = sorted(glob.glob(os.path.join(src_dir, '*.zip')))
    if len(outer) != 1:
        raise SystemExit('expected exactly one artifact zip, got %r' % outer)
    with zipfile.ZipFile(outer[0]) as z:
        inner = [n for n in z.namelist() if n.lower().endswith('.zip')]
        if len(inner) != 1:
            raise SystemExit('expected one inner zip, got %r' % inner)
        name = os.path.basename(inner[0])
        dst = os.path.join(dst_dir, name)
        with z.open(inner[0]) as src, open(dst, 'wb') as out:
            shutil.copyfileobj(src, out, 8 * 1024 * 1024)
    print('delta base:', dst, os.path.getsize(dst))
    return 0


if __name__ == '__main__':
    sys.exit(main())
