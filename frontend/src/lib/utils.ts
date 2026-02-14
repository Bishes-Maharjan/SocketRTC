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
 console.log('This is image: ',image);
 console.log('This is process.env.NEXT_PUBLIC_API_URL: ',process.env.NEXT_PUBLIC_API_URL);
  const img = image.includes('uploads')
    ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}${image}`
    : image;

  
  return img;
};
