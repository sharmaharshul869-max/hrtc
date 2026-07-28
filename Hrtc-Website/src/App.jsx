import "./App.css";

function App() {
  return (
    <>

      {/* NAVBAR */}
      <header className="navbar">

        <div className="logo">
          <img src="/logo.png" alt="HRTC Logo" />
          <h2>HRTC</h2>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#routes">Routes</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="book-btn">
          Book Ticket
        </button>

      </header>



      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">

          <h1>
            Welcome To
            <br />
            <span>Himachal Road Transport Corporation</span>
          </h1>

          <p>
            Travel across the beautiful mountains of Himachal Pradesh
            with safe, affordable and comfortable HRTC bus services.
          </p>


          <div className="hero-buttons">

            <button className="primary-btn">
              Book Bus
            </button>


            <button className="secondary-btn">
              Explore Routes
            </button>

          </div>


          {/* SEARCH BOX */}

          <div className="search-box">

            <input 
              type="text"
              placeholder="From"
            />


            <input
              type="text"
              placeholder="To"
            />


            <input
              type="date"
            />


            <button>
              Search Bus
            </button>

          </div>


        </div>

      </section>




      {/* ABOUT */}

      <section id="about">

        <div className="section-title">

          <h2>
            About HRTC
          </h2>

          <p>
            Himachal Road Transport Corporation connects villages,
            towns and cities of Himachal Pradesh.
          </p>

        </div>


      </section>





      {/* SERVICES */}

      <section id="services">

        <div className="section-title">

          <h2>
            Our Services
          </h2>

        </div>


        <div className="grid-3">


          <div className="card">
            <h3>
              Online Booking
            </h3>

            <p>
              Easy and convenient bus ticket booking.
            </p>
          </div>



          <div className="card">

            <h3>
              Volvo Services
            </h3>

            <p>
              Premium comfortable travel experience.
            </p>

          </div>




          <div className="card">

            <h3>
              Tourist Buses
            </h3>

            <p>
              Explore Himachal Pradesh with HRTC.
            </p>

          </div>


        </div>

      </section>





      {/* ROUTES */}

      <section id="routes">


        <div className="section-title">

          <h2>
            Popular Routes
          </h2>

        </div>



        <div className="grid-3">


          <div className="card">
            <h3>
              Shimla - Delhi
            </h3>
            <p>
              Daily bus connectivity.
            </p>
          </div>


          <div className="card">
            <h3>
              Manali - Chandigarh
            </h3>

            <p>
              Mountain route service.
            </p>
          </div>


          <div className="card">
            <h3>
              Dharamshala - Delhi
            </h3>

            <p>
              Comfortable journey.
            </p>
          </div>


        </div>


      </section>





      {/* STATS */}

      <section className="info">


        <div className="card">
          <h2>
            1500+
          </h2>

          <p>
            Buses
          </p>
        </div>



        <div className="card">

          <h2>
            350+
          </h2>

          <p>
            Routes
          </p>

        </div>



        <div className="card">

          <h2>
            5000+
          </h2>

          <p>
            Daily Trips
          </p>

        </div>



        <div className="card">

          <h2>
            24×7
          </h2>

          <p>
            Support
          </p>

        </div>


      </section>






      {/* CONTACT */}

      <section id="contact">


        <div className="section-title">

          <h2>
            Contact Us
          </h2>


          <p>
            HRTC Head Office Himachal Pradesh
          </p>

        </div>


      </section>






      {/* FOOTER */}

      <footer className="footer">

        <h3>
          HRTC
        </h3>

        <p>
          Himachal Road Transport Corporation © 2026
        </p>


      </footer>



    </>
  );
}


export default App;