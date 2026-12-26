function Team() {
  return (
    <div className="container">
      <div className="row text-center mt-5">
        <h1 className="fs-2">People</h1>
      </div>

      <div className="row p-5 mt-5">
        <div className="col-6 text-center">
          <img
            src="/Media/Picsart_26-11-17_19-12-48-762.jpg"
            alt="Amandeep Singh"
            style={{
              width: "300px",
              height: "300px",
              borderRadius: "50%",
              objectFit: "cover",
              objectPosition: "center",
                transform: "scale(1.15)",
            }}
          />

          <h4 className="mt-4">Amandeep Singh</h4>
          <p className="text-muted">MERN Stack Developer</p>
        </div>

        <div className="col-6">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>

          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
        </div>
      </div>
    </div>
  );
}

export default Team;
