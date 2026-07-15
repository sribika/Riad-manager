export const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:4000";

export type Chambre = {
  id: number;
  riad_id: number;
  numero: string;
  type: string;
  capacite: number;
  prix_nuit: string;
  disponible: boolean;
};

export type Riad = {
  id: number;
  nom: string;
  description: string | null;
  ville: string;
  adresse: string;
  prix_nuit: string;
  image_url: string | null;
  chambres?: Chambre[];
};
