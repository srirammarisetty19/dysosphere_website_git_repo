"""Extract individual TTF faces from a TrueType Collection (.ttc) without external deps."""
import struct
import sys


def extract_ttc_faces(ttc_path):
    data = open(ttc_path, "rb").read()
    assert data[:4] == b"ttcf", "not a TTC"
    num_fonts = struct.unpack(">I", data[8:12])[0]
    offsets = struct.unpack(">" + "I" * num_fonts, data[12 : 12 + 4 * num_fonts])
    faces = []
    for off in offsets:
        sfnt_version, num_tables = struct.unpack(">IH", data[off : off + 6])
        records = []
        for i in range(num_tables):
            rec = data[off + 12 + i * 16 : off + 12 + (i + 1) * 16]
            tag, checksum, t_off, t_len = struct.unpack(">4sIII", rec)
            records.append((tag, checksum, t_off, t_len))
        header = data[off : off + 12]
        out = bytearray(header)
        dir_size = 16 * num_tables
        cursor = 12 + dir_size
        table_blobs = []
        new_records = bytearray()
        for tag, checksum, t_off, t_len in records:
            blob = data[t_off : t_off + t_len]
            pad = (4 - (t_len % 4)) % 4
            new_records += struct.pack(">4sIII", tag, checksum, cursor, t_len)
            table_blobs.append(blob + b"\0" * pad)
            cursor += t_len + pad
        out += new_records
        for b in table_blobs:
            out += b
        faces.append(bytes(out))
    return faces


if __name__ == "__main__":
    import fitz

    for i, face in enumerate(extract_ttc_faces(sys.argv[1])):
        f = fitz.Font(fontbuffer=face)
        print(i, f.name)
