import { format, isToday, isYesterday } from "date-fns";

export function formatMessageTime(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";

  if (isToday(date)) {
    return format(date, "hh:mm a");
  }

  if (isYesterday(date)) {
    return `Yesterday, ${format(date, "hh:mm a")}`;
  }

  return format(date, "do MMM");
}

export const capitialize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1);

export const getImage = (image: string | undefined): string => {
  if (!image) return '';
  // Images served by our own API are relative paths (/upload/image/<id>, or the
  // legacy /uploads/<file> shipped in the repo). Everything else is a full
  // third-party URL such as a Google avatar.
  return image.startsWith('/')
    ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}${image}`
    : image;
};
