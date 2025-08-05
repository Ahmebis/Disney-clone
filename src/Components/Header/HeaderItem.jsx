import React from "react";

function HeaderItem({ name, Icon }) {
  return (
    <div className="mb-3 text-white flex items-center gap-3 text-[15px] font-semibold cursor-pointer hover:underline underline-offset-8 duration-700">
      <Icon />
      <h2 className="">{name}</h2>
    </div>
  );
}

export default HeaderItem;
