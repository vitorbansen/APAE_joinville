// Formatação de datas de notícias e eventos (o conteúdo fica em src/lib/content)
const months = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const monthsLong = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

export function formatDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return `${day} de ${monthsLong[month - 1]} de ${year}`;
}

export function dateParts(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return { day: String(day).padStart(2, "0"), month: months[month - 1], year };
}
