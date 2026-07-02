const Avatar = ({
  name = "FD",
}) => {
  return (
    <div
      className="
      h-11
      w-11
      rounded-full
      bg-gradient-to-br
      from-violet-500
      via-cyan-500
      to-emerald-400
      flex
      items-center
      justify-center
      font-bold
      shadow-lg
      "
    >
      {name}
    </div>
  );
};

export default Avatar;