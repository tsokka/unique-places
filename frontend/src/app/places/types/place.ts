export type PlaceCategory = 'hotel' | 'restaurant' | 'entertainment' | 'nature' | 'culture' | 'architecture' | 'spa';

export type PlaceResponse = {
  id: string;
  name: string;
  category: PlaceCategory;
  city: string;
  country: string;
  rating: number | null;
  priceLevel: number | null;
  tags: string[];
  shortDescription: string;
  description: string;
  imageUrl: string;
  badge: string | null;
  latitude: number | null;
  longitude: number | null;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
};

export type PlaceListResponse = {
  items: PlaceResponse[];
  total: number;
};

export type Place = PlaceResponse & {
  isFavorite: boolean;
};

export type FavoriteAddResponse = {
  favorite: {
    id: string;
    placeId: string;
    createdAt: string;
  };
  place: PlaceResponse;
};

export type FavoriteDeleteResponse = {
  ok: boolean;
};
