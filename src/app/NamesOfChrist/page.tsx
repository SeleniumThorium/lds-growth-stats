import type { Metadata } from "next";
import { NamesOfChristApp } from "./NamesOfChristApp";

export const metadata: Metadata = {
  title: "Names of Christ — Seth Manwaring",
  description:
    "A searchable index of names and titles of Jesus Christ from the Old Testament, New Testament, Book of Mormon, and Talmage's Jesus the Christ.",
};

export default function NamesOfChristPage() {
  return <NamesOfChristApp />;
}
