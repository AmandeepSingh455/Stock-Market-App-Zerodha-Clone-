function Team() {
  return (
    <div className="container">
      <div className="row text-center mt-4 mt-md-5">
        <h1 className="fs-2">People</h1>
      </div>

      <div className="row p-3 p-md-5 mt-3 mt-md-5 align-items-center g-4">
        <div className="col-12 col-md-6 text-center">
          <div
            style={{
              width: "100%",
              maxWidth: "280px",
              aspectRatio: "1 / 1",
              borderRadius: "50%",
              overflow: "hidden",
              margin: "0 auto",
            }}
          >
            <img
              src="/Media/Picsart_26-11-17_19-12-48-762.jpg"
              alt="Amandeep Singh"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                transform: "scale(1.15)",
              }}
            />
          </div>

          <h4 className="mt-4">Amandeep Singh</h4>
          <p className="text-muted">MERN Stack Developer</p>
        </div>

        <div className="col-12 col-md-6">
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
