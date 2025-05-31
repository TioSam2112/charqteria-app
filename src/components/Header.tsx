import React from "react";
import Image from "next/image";
import logoCharqteria from "../../assets/logo-charqteria-blanco.png";

export const Header = () => {
  return(
    <>
      <header>
        <Image src={logoCharqteria} alt="Logo CharQteria" />
        <h1>Bienvenido usuario logueado</h1>
      </header>
    </>
  );
}