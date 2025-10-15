const Content = () => {
  const getFeriados = async () => {
    const res = await fetch("https://api.argentinadatos.com/v1/feriados/2025");
    const feriados = await res.json();
    console.log(feriados);
  };

  getFeriados();
  return (
    <div className="flex flex-col w-full items-center h-10 p-3 mt-10">
      <p className="w-fit">Content</p>
    </div>
  );
};

export default Content;
