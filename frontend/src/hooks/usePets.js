import { useState } from "react";

const keyFor = (userId) => `zenvePets:${userId ?? "guest"}`;

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

// no pets endpoint in the API sheet yet, so pets live in this browser, one list per user
function usePets(userId) {
  const key = keyFor(userId);
  const [pets, setPets] = useState(() => read(key));

  const save = (next) => {
    setPets(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      setTimeout(() => {
        console.warn(
          "Failed to save pets to localStorage. Changes will not persist.",
        );
      }, 0);
    }
  };

  const addPet = (pet) =>
    save([...pets, { ...pet, id: Date.now().toString() }]);
  const removePet = (id) => save(pets.filter((p) => p.id !== id));

  return { pets, addPet, removePet };
}

export default usePets;
