class Email {
  kirim(penerima, pesan) {
    console.log(`[Email] Ke ${penerima}@mail.com: ${pesan}`);
  }
}

class SMS {
  kirim(penerima, pesan) {
    const maksPanjang = 20;
    const pesanTerpotong =
      pesan.length > maksPanjang
        ? `${pesan.slice(0, maksPanjang - 3)}...`
        : pesan;
    console.log(`[SMS] Ke ${penerima}: ${pesanTerpotong}`);
  }
}

class Push {
  kirim(penerima, pesan) {
    console.log(`[Push] ${penerima} -> ${pesan.toUpperCase()}`);
  }
}

class NotifikasiFactory {
  buat(jenis) {
    const normalJenis = String(jenis).toLowerCase().trim();
    switch (normalJenis) {
      case "email":
        return new Email();
      case "sms":
        return new SMS();
      case "push":
        return new Push();
      default:
        throw new Error(`Jenis notifikasi "${jenis}" tidak dikenal`);
    }
  }
}


const factory = new NotifikasiFactory();
["email", " SMS ", "Push"].forEach((j) =>
  factory.buat(j).kirim("andi", "Tagihan Anda jatuh tempo besok")
);

try {
  factory.buat("fax");
} catch (e) {
  console.log("Error:", e.message);
}
console.log(factory.buat("EMAIL") instanceof Email);