// Här hämtar du data. Följ stegen i README.
//
// Steg 1: skriv fetchJson<T>(url: string): Promise<T>.
// Steg 4: ändra den till fetchJson<T>(url: string, parse: (data: unknown) => T): Promise<T>.

export {};


export const fetchJson = async <T>(url: string,parse: (data: unknown) => T): Promise<T> => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Något gick fel");
  }

  const data: unknown = await response.json();

  return parse(data);
};

   