import { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import ConfirmDialog from "../common/ConfirmDialog";
import { primaryButton } from "../../utils/uiStyles";

const PET_TYPES = {
  "male-dog": { label: "Male puppy", petType: "dog", gender: "M" },
  "female-dog": { label: "Female puppy", petType: "dog", gender: "F" },
  "male-kitten": { label: "Male kitten", petType: "kitten", gender: "M" },
  "female-kitten": { label: "Female kitten", petType: "kitten", gender: "F" },
};
const PET_SIZES = {
  XS: "chest 36 cm",
  S: "chest 42 cm",
  M: "chest 52 cm",
  L: "chest 62 cm",
};

const field =
  "mt-1.5 w-full rounded-sm border border-[#d6d2c0] bg-white px-4 py-3.5 outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40";

function PetsPanel({ pets, onAdd, onRemove }) {
  const [name, setName] = useState("");
  const [kind, setKind] = useState("male-dog");
  const [size, setSize] = useState("XS");
  const [error, setError] = useState("");
  const [toRemove, setToRemove] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return setError("Enter your pet’s name.");
    if (trimmed.length > 30)
      return setError("Name can be up to 30 characters.");
    onAdd({ name: trimmed, kind, size });
    setName("");
    setError("");
  };

  return (
    <section>
      <h1 className="font-display text-5xl font-medium text-forest-900 md:text-[64px]">
        My pets
      </h1>

      {pets.length > 0 && (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {pets.map((p) => {
            const t = PET_TYPES[p.kind];
            return (
              <li key={p.id} className="border border-line bg-ivory p-6">
                <h2 className="font-display text-3xl text-forest-900">
                  {p.name}
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {t.label} · Size {p.size}
                  <br />
                  {PET_SIZES[p.size]}
                </p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <Link
                    to={`/shop?audience=pets&petType=${t.petType}&petGender=${t.gender}`}
                    className="font-semibold text-forest-900 underline decoration-gold-400 underline-offset-4"
                  >
                    Shop for {p.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setToRemove(p)}
                    className="flex items-center gap-1.5 text-red-600"
                    aria-label={`Remove ${p.name}`}
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {pets.length === 0 && (
        <p className="mt-4 text-muted">
          No pets yet. Add one to get outfits cut for their size.
        </p>
      )}

      <h2 className="mb-5 mt-14 font-display text-3xl text-forest-900">
        Add a pet
      </h2>
      <form
        onSubmit={submit}
        noValidate
        className="grid max-w-3xl items-end gap-4 sm:grid-cols-[1.2fr_1fr_1fr_auto]"
      >
        <label className="text-sm text-muted">
          Name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={30}
            className={field}
          />
        </label>
        <label className="text-sm text-muted">
          Gender
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value)}
            className={field}
          >
            {Object.entries(PET_TYPES).map(([v, t]) => (
              <option key={v} value={v}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm text-muted">
          Size
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className={field}
          >
            {Object.keys(PET_SIZES).map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <button type="submit" className={`${primaryButton} !py-3.5`}>
          Add
        </button>
      </form>
      {error && (
        <p className="mt-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}

      {toRemove && (
        <ConfirmDialog
          title="Remove pet"
          message={`Remove ${toRemove.name} from your pets?`}
          confirmLabel="Remove"
          onConfirm={() => {
            onRemove(toRemove.id);
            setToRemove(null);
          }}
          onCancel={() => setToRemove(null)}
        />
      )}
    </section>
  );
}

export default PetsPanel;
