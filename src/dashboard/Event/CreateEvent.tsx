import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import InputText from "../../Components/UI/InputText";
import { Button } from "../../Components/UI/Button";
import { useForm } from "react-hook-form";
import InputSelectEvent from "../../Components/UI/Select";
import InputDate from "../../Components/UI/InputDate";
import Textarea from "../../Components/UI/TextArea";
import { useState } from "react";

type FormData = {
  nama: string;
  category: string;
  pembicara: string;
  date: string;
  deskripsi: string;
  lokasi: string;      // ✅ tambah
  kapasitas: string;   // ✅ tambah
};

const schema = z.object({
  nama: z.string().min(1, "Nama harus diisi"),
  category: z.string().min(1, "Category harus dipilih"),
  pembicara: z.string().min(1, "Pembicara harus dipilih"),
  date: z.string().min(1, "Tanggal harus diisi"),
  deskripsi: z.string().max(500, "Deskripsi maksimal 500 karakter"),
  lokasi: z.string().min(1, "Lokasi harus diisi"),                        // ✅ tambah
  kapasitas: z.string().min(1, "Kapasitas harus diisi"),                  // ✅ tambah
});

export default function EventCreate() {
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema), mode: "onChange" });

  const categoryValue = watch("category");
  const pembicaraValue = watch("pembicara");

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: data.nama,                        // ✅ fix: 'name' → 'nama'
          categoryId: Number(data.category),
          pembicaraId: Number(data.pembicara),
          tanggal: data.date,
          deskripsi: data.deskripsi,              // ✅ fix: 'description' → 'deskripsi'
          lokasi: data.lokasi,                    // ✅ tambah
          kapasitas: Number(data.kapasitas),      // ✅ tambah
        }),
      });

      if (!response.ok) throw new Error("Gagal menambahkan event");

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      reset();
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan, coba lagi");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-black uppercase tracking-tight border-b-4 border-black pb-4 mb-6">
        New Event
      </h2>

      {success && (
        <div className="mb-4 px-4 py-3 border-2 border-black bg-green-300 font-bold shadow-[3px_3px_0px_0px_#000]">
          Event berhasil ditambahkan!
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="border-4 border-black shadow-[6px_6px_0px_0px_#000] bg-white p-6 flex flex-col gap-4 max-w-md"
      >
        <InputText
          label="Nama Event"
          nama="nama"
          register={register}
          error={errors.nama?.message}
        />
        <InputSelectEvent
          label="Pilih Category"
          nama="category"
          register={register}
          setValue={setValue}
          error={errors.category?.message}
          endpoint="categories"
          value={categoryValue}
        />
        <InputSelectEvent
          label="Pilih Pembicara"
          nama="pembicara"
          register={register}
          setValue={setValue}
          error={errors.pembicara?.message}
          endpoint="pembicara"
          value={pembicaraValue}
        />
        <InputDate
          label="Tanggal Event"
          nama="date"
          register={register}
          setValue={setValue}
          error={errors.date?.message}
        />
        <InputText
          label="Lokasi"
          nama="lokasi"
          register={register}
          error={errors.lokasi?.message}
        />
        <InputText
          label="Kapasitas"
          nama="kapasitas"
          register={register}
          error={errors.kapasitas?.message}
        />
        <Textarea
          label="Deskripsi Event"
          nama="deskripsi"
          register={register}
          error={errors.deskripsi?.message}
        />
        <Button
          label="Add"
          type="submit"
          variant="primary"
          className="bg-blue-500 text-white font-black uppercase border-2 border-black shadow-[3px_3px_0px_0px_#000] hover:bg-blue-400 hover:shadow-[5px_5px_0px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_0px_#000] transition-all"
        />
      </form>
    </div>
  );
}
