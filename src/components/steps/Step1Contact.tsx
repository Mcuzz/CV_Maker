import { ChangeEvent, useState } from "react";
import { useCVStore } from "../../store/useCVStore";
import { Input } from "../ui/Input";
import Button from "../ui/Button";

export default function Step1Contact() {
  const { data, updateContact, setStep } = useCVStore();
  const { contact } = data;
  const [showMore, setShowMore] = useState(false);

  const handlePhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => updateContact({ photo: reader.result as string });
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl">
        Empecemos con tus <span className="italic">datos de contacto</span>
      </h1>
      <p className="mt-2 text-sm text-ink/60">
        Para que los reclutadores te contacten, recomendamos agregar nombre, correo y teléfono.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4">
        <Input
          label="Nombre"
          value={contact.firstName}
          onChange={(e) => updateContact({ firstName: e.target.value })}
          placeholder="ej. Natalia"
        />
        <Input
          label="Apellido"
          value={contact.lastName}
          onChange={(e) => updateContact({ lastName: e.target.value })}
          placeholder="ej. Urias"
        />
        <Input
          label="Puesto deseado"
          value={contact.jobTitle}
          onChange={(e) => updateContact({ jobTitle: e.target.value })}
          placeholder="ej. Software Engineer"
          className="col-span-2"
        />

        <div className="col-span-2">
          <p className="field-label">Foto (opcional)</p>
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-mist">
              {contact.photo ? (
                <img src={contact.photo} className="h-full w-full object-cover" alt="" />
              ) : (
                <span className="text-ink/30">＋</span>
              )}
            </div>
            <label className="btn-pill cursor-pointer text-xs">
              {contact.photo ? "Cambiar foto" : "Agregar foto"}
              <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
            </label>
            {contact.photo && (
              <button
                onClick={() => updateContact({ photo: null })}
                className="text-xs text-ink/50 hover:text-ink"
              >
                Quitar
              </button>
            )}
          </div>
        </div>

        <Input
          label="Email"
          type="email"
          value={contact.email}
          onChange={(e) => updateContact({ email: e.target.value })}
          placeholder="ej. natalia@email.com"
        />
        <Input
          label="Teléfono"
          value={contact.phone}
          onChange={(e) => updateContact({ phone: e.target.value })}
          placeholder="ej. +52 662 123 4567"
        />
        <Input
          label="Código postal"
          value={contact.postalCode}
          onChange={(e) => updateContact({ postalCode: e.target.value })}
        />
        <Input
          label="Ciudad"
          value={contact.city}
          onChange={(e) => updateContact({ city: e.target.value })}
          placeholder="ej. Hermosillo"
        />
      </div>

      <button
        onClick={() => setShowMore((v) => !v)}
        className="label-tag mt-6 flex items-center gap-2"
      >
        {showMore ? "Ocultar" : "Agregar"} más detalles (fecha de nacimiento, nacionalidad, etc.){" "}
        {showMore ? "︿" : "﹀"}
      </button>

      {showMore && (
        <div className="mt-4 grid grid-cols-2 gap-4 rounded-lg bg-mist p-4">
          <Input
            label="Fecha de nacimiento"
            value={contact.birthdate ?? ""}
            onChange={(e) => updateContact({ birthdate: e.target.value })}
            placeholder="dd/mm/aaaa"
          />
          <Input
            label="LinkedIn / Website"
            value={contact.linkedin ?? ""}
            onChange={(e) => updateContact({ linkedin: e.target.value })}
          />
          <Input
            label="Nacionalidad"
            value={contact.nationality ?? ""}
            onChange={(e) => updateContact({ nationality: e.target.value })}
          />
          <Input
            label="Licencia de conducir"
            value={contact.drivingLicense ?? ""}
            onChange={(e) => updateContact({ drivingLicense: e.target.value })}
          />
        </div>
      )}

      <div className="mt-10 flex justify-end">
        <Button variant="solid" onClick={() => setStep(1)}>
          Siguiente →
        </Button>
      </div>
    </div>
  );
}
