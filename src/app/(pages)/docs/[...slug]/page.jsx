import React from "react";

const Docs = async ({ params }) => {
  const { slug } = await params;

  console.log(slug);

  return (
    <div>
      <div className="space-y-10">
        <h1>Belge Sayfası</h1>
        <h2>{slug.join("/")}</h2>
      </div>
    </div>
  );
};

export default Docs;
