import React from "react";

interface Props {
  img: string;
  name: string;
  ciudad: string;
  descripcion: string;
}

const Perfil: React.FC<Props> = (props) => {
  return (
    <div className="flex flex-col items-center text-center">
      <img
        className="profile-photo"
        src={props.img}
        alt={props.name}
        width={84}
        height={84}
      />
      <h1 className="profile-name">{props.name}</h1>
      <p className="profile-loc">{props.ciudad}</p>
      <p className="profile-desc">{props.descripcion}</p>
    </div>
  );
};

export default Perfil;
