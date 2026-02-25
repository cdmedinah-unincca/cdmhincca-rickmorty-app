// Definimos la estructura que nos devuelve la API
// Esto ayuda a que el editor nos ayude con autocompletado y evita errores
export interface Character {
    id: number;
    name: string;
    status: 'Alive' | 'Dead' | 'unknown'; // Valores posibles según la API
    species: string;
    image: string;
    gender: string;
    type?: string;
    origin: {
        name: string;
        url: string;
    };
    location: {
        name: string;
        url: string;
    };
    episode: string[];
    url: string;
    created: string;
}

// Interface para la respuesta paginada de la API
export interface CharacterResponse {
    info: {
        count: number;
        pages: number;
        next: string | null;
        prev: string | null;
    };
    results: Character[];
}