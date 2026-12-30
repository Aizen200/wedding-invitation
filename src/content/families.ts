import type { Family } from "@/components/FamilyTree";
import dungarshi from "@/assets/dungarshi.webp";
import manjulabenShah from "@/assets/manjulaben-shah.webp";
import sunderji from "@/assets/sunderji.webp";
import manjulabenGala from "@/assets/manjulaben-gala.webp";
import ajay from "@/assets/ajay.webp";
import namrata from "@/assets/namrata.webp";
import himakshi from "@/assets/himakshi.webp";
import mahendra from "@/assets/mahendra.webp";
import amrutben from "@/assets/amrutben.webp";
import dhirajlal from "@/assets/dhirajlal.webp";
import ratanben from "@/assets/ratanben.webp";
import paresh from "@/assets/paresh.webp";
import nita from "@/assets/nita.webp";
import jatan from "@/assets/jatan.webp";

export const shah: Family = {
  title: "The Shah Family",
  sides: [
    {
      grandparents: [
        { photo: dungarshi, name: "Dungarshi", lines: ["Dungarshi", "Jagshi Shah", "(Navavas)"] },
        { photo: manjulabenShah, name: "Manjulaben Shah", lines: ["Manjulaben", "Dungarshi Shah"] },
      ],
      parent: { photo: ajay, name: "Ajay Dungarshi Shah" },
    },
    {
      grandparents: [
        { photo: sunderji, name: "Sunderji", lines: ["Sunderji", "Khetsi Gala", "(Toda)"] },
        { photo: manjulabenGala, name: "Manjulaben Gala", lines: ["Manjulaben", "Sunderji Gala"] },
      ],
      parent: { photo: namrata, name: "Namrata Ajay Shah" },
    },
  ],
  child: { photo: himakshi, name: "Himakshi Ajay Shah" },
};

export const gada: Family = {
  title: "The Gada Family",
  sides: [
    {
      grandparents: [
        { photo: mahendra, name: "Mahendra", lines: ["Mahendra", "Ratanshi Gada", "(Rayan)"] },
        { photo: amrutben, name: "Amrutben", lines: ["Amrutben", "Mahendra Gada"] },
      ],
      parent: { photo: paresh, name: "Paresh Mahendra Gada" },
    },
    {
      grandparents: [
        { photo: dhirajlal, name: "Dhirajlal", lines: ["Dhirajlal", "Dhanji Savla", "(Mota Asambiya)"] },
        { photo: ratanben, name: "Ratanben", lines: ["Ratanben", "Dhirajlal Savla"] },
      ],
      parent: { photo: nita, name: "Nita Paresh Gada" },
    },
  ],
  child: { photo: jatan, name: "Jatan Paresh Gada" },
};
