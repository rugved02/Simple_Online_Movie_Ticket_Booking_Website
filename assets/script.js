(function () {
  const KEYS = {
    users: 'omts_users',
    movies: 'omts_movies',
    bookings: 'omts_bookings',
    currentUser: 'omts_current_user',
    pending: 'omts_pending_booking',
  };

  const seedMovies = [

    {
      id: 'mv-1',
      title: 'Antman',
      genre: 'Action / Comedy',
      duration: 117,
      price: 220,
      poster: 'poster/Antman.png',
      description: "A small-time thief turned superhero uses a suit that shrinks him and gives him super strength."
    },
    {
      id: 'mv-2',
      title: 'Avengers: Endgame',
      genre: 'Superhero / Sci-Fi',
      duration: 181,
      price: 350,
      poster: 'poster/AvengersEndgame.png',
      description: "The surviving Avengers assemble for a final stand to undo Thanos' devastation."
    },
    {
      id: 'mv-3',
      title: 'Avengers: Infinity War',
      genre: 'Superhero / Sci-Fi',
      duration: 149,
      price: 330,
      poster: 'poster/AvengersInfinityWar.png',
      description: "Heroes across the universe band together to stop Thanos from collecting all the Infinity Stones."
    },
    {
      id: 'mv-4',
      title: 'Black Panther',
      genre: 'Action / Adventure',
      duration: 134,
      price: 300,
      poster: 'poster/BlackPanther.png',
      description: "T'Challa returns home to Wakanda to take the throne and faces a powerful challenger."
    },
    {
      id: 'mv-5',
      title: 'Captain America: The First Avenger',
      genre: 'Action / War',
      duration: 124,
      price: 240,
      poster: 'poster/CaptainAmericaTheFirstAvenger.png',
      description: "Steve Rogers becomes the super-soldier Captain America during World War II."
    },
    {
      id: 'mv-6',
      title: 'Captain America: Civil War',
      genre: 'Superhero / Action',
      duration: 147,
      price: 320,
      poster: 'poster/CivilWar.png',
      description: "A political disagreement fractures the Avengers into opposing factions."
    },
    {
      id: 'mv-7',
      title: 'Doctor Strange',
      genre: 'Fantasy / Superhero',
      duration: 115,
      price: 280,
      poster: 'poster/DoctorStrange.png',
      description: "A brilliant surgeon discovers the mystic arts and must protect the world from a dark dimension."
    },
    {
      id: 'mv-8',
      title: 'Guardians of the Galaxy',
      genre: 'Sci-Fi / Adventure',
      duration: 121,
      price: 260,
      poster: 'poster/GuardianOfTheGalaxy.png',
      description: "A band of unlikely heroes join forces to stop a powerful villain from destroying the galaxy."
    },
    {
      id: 'mv-9',
      title: 'Iron Man',
      genre: 'Superhero / Action',
      duration: 126,
      price: 270,
      poster: 'poster/Ironman.png',
      description: "Genius billionaire Tony Stark builds a powered suit of armor to escape captivity and become Iron Man."
    },
    {
      id: 'mv-10',
      title: 'Spider-Man: Far From Home',
      genre: 'Superhero / Adventure',
      duration: 129,
      price: 290,
      poster: 'poster/Spider-ManFarFromHome.png',
      description: "Peter Parker goes on a school trip to Europe but must suit up again when new threats emerge."
    },
    {
      id: 'mv-11',
      title: 'Spider-Man: No Way Home',
      genre: 'Superhero / Adventure',
      duration: 148,
      price: 320,
      poster: 'poster/Spider-ManNoWayHome.png',
      description: "Peter Parker's life spirals out of control after his identity is revealed — multiverse chaos ensues."
    },
    {
      id: 'mv-12',
      title: 'The Avengers',
      genre: 'Superhero / Action',
      duration: 143,
      price: 310,
      poster: 'poster/TheAvengers.png',
      description: "Earth's mightiest heroes must team up to stop Loki and his alien army."
    },
    {
      id: 'mv-13',
      title: 'Thor',
      genre: 'Fantasy / Action',
      duration: 115,
      price: 250,
      poster: 'poster/Thor.png',
      description: "The powerful but arrogant god Thor is cast out of Asgard and must prove himself on Earth."
    }
  ];

  const defaultAdmin = {
    name: 'Cinema Admin',
    username: 'admin',
    email: 'admin@cinema.com',
    password: 'admin123',
    isAdmin: true,
  };

  // Helpers
  const getJson = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn('Failed to parse storage', key, e);
      return fallback;
    }
  };

  const setJson = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  const currency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

  const uid = (prefix = 'id') => `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36)}`;

  const byId = (id) => document.getElementById(id);

  const qs = (sel) => document.querySelector(sel);

  const qsa = (sel) => Array.from(document.querySelectorAll(sel));

  // Data access
  const getUsers = () => getJson(KEYS.users, []);
  const saveUsers = (users) => setJson(KEYS.users, users);

  const getMovies = () => getJson(KEYS.movies, []);
  const saveMovies = (movies) => setJson(KEYS.movies, movies);

  const getBookings = () => getJson(KEYS.bookings, []);
  const saveBookings = (bookings) => setJson(KEYS.bookings, bookings);

  const getCurrentUser = () => getJson(KEYS.currentUser, null);
  const setCurrentUser = (user) => setJson(KEYS.currentUser, user);
  const clearPending = () => localStorage.removeItem(KEYS.pending);

  const seedStorage = () => {
    const users = getUsers();
    if (!users.some((u) => u.isAdmin)) {
      users.push(defaultAdmin);
      saveUsers(users);
    }
    if (getMovies().length === 0) {
      saveMovies(seedMovies);
    }
    if (!Array.isArray(getBookings())) {
      saveBookings([]);
    }
  };

  const showToast = (msg, type = 'ok') => {
    const el = byId('toast');
    if (!el) return;
    el.textContent = msg;
    el.className = `alert ${type === 'error' ? 'error' : ''}`;
    el.style.display = 'block';
    setTimeout(() => {
      el.style.display = 'none';
    }, 2500);
  };

  const hydrateNav = () => {
    const user = getCurrentUser();
    const userChip = qs('[data-user-chip]');
    const logoutBtn = qs('[data-logout]');
    const loginLink = qs('[data-login-link]');
    const registerLink = qs('[data-register-link]');

    if (user && userChip) {
      userChip.style.display = 'inline-flex';
      userChip.textContent = `${user.name} ${user.isAdmin ? '(Admin)' : ''}`;
      logoutBtn && (logoutBtn.style.display = 'inline-flex');
      loginLink && (loginLink.style.display = 'none');
      registerLink && (registerLink.style.display = 'none');
    } else {
      userChip && (userChip.style.display = 'none');
      logoutBtn && (logoutBtn.style.display = 'none');
      loginLink && (loginLink.style.display = 'inline-flex');
      registerLink && (registerLink.style.display = 'inline-flex');
    }
    if (logoutBtn) {
      logoutBtn.onclick = () => {
        localStorage.removeItem(KEYS.currentUser);
        clearPending();
        window.location.href = 'index.html';
      };
    }
  };

  const requireAuth = (opts = {}) => {
    const user = getCurrentUser();
    const { adminOnly = false } = opts;
    if (!user) {
      window.location.href = 'login.html';
      return null;
    }
    if (adminOnly && !user.isAdmin) {
      window.location.href = 'index.html';
      return null;
    }
    return user;
  };

  // Page handlers
  const handleRegister = () => {
    const form = byId('register-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const users = getUsers();
      const exists = users.find(
        (u) => u.email.toLowerCase() === data.email.toLowerCase() || u.username.toLowerCase() === data.username.toLowerCase()
      );
      if (exists) {
        showToast('User already exists with that email/username', 'error');
        return;
      }
      const user = {
        name: data.name.trim(),
        username: data.username.trim(),
        email: data.email.trim(),
        password: data.password,
        isAdmin: false,
      };
      users.push(user);
      saveUsers(users);
      setCurrentUser(user);
      showToast('Registered! Redirecting...');
      setTimeout(() => (window.location.href = 'index.html'), 800);
    });
  };

  const handleLogin = () => {
    const form = byId('login-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const asAdmin = !!data.admin;
      const users = getUsers();
      const user = users.find(
        (u) =>
          (u.email.toLowerCase() === data.identifier.toLowerCase() ||
            u.username.toLowerCase() === data.identifier.toLowerCase()) &&
          u.password === data.password &&
          (!asAdmin || u.isAdmin)
      );
      if (!user) {
        showToast('Invalid credentials', 'error');
        return;
      }
      setCurrentUser(user);
      showToast('Welcome back!');
      setTimeout(() => {
        window.location.href = user.isAdmin ? 'admin.html' : 'index.html';
      }, 500);
    });
  };

  const renderMoviesHome = () => {
    const grid = byId('movie-grid');
    if (!grid) return;
    const movies = getMovies();
    if (!movies.length) {
      grid.innerHTML = '<div class="notice">No movies yet. Admins can add from the admin page.</div>';
      return;
    }
    grid.innerHTML = movies
      .map(
        (m) => `
        <div class="card">
          <span class="tag">${m.genre}</span>
          <img src="${m.poster}" alt="${m.title}">
          <h3>${m.title}</h3>
          <p class="muted">${m.description}</p>
          <div class="card-footer">
            <div>
              <div class="chip">${m.duration} mins</div>
              <div class="muted">From ${currency(m.price)}</div>
            </div>
            <button class="btn primary" data-book="${m.id}">Book</button>
          </div>
        </div>
      `
      )
      .join('');

    grid.querySelectorAll('[data-book]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.preventDefault();
        const user = getCurrentUser();
        if (!user) {
          window.location.href = 'login.html';
          return;
        }
        const movieId = btn.getAttribute('data-book');
        window.location.href = `seats.html?id=${encodeURIComponent(movieId)}`;
      });
    });
  };

  const handleSeatSelection = () => {
    const container = byId('seat-wrapper');
    if (!container) return;
    const user = requireAuth();
    if (!user) return;
    const params = new URLSearchParams(window.location.search);
    const movieId = params.get('id');
    const movies = getMovies();
    const movie = movies.find((m) => m.id === movieId);
    if (!movie) {
      window.location.href = 'index.html';
      return;
    }
    byId('seat-movie-title').textContent = movie.title;
    byId('seat-movie-meta').textContent = `${movie.genre} • ${movie.duration} mins • ${currency(movie.price)}`;

    const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
    const cols = 10;
    const bookings = getBookings().filter((b) => b.movieId === movieId);
    const takenSeats = new Set(bookings.flatMap((b) => b.seats || []));
    const selected = new Set();
    const grid = byId('seat-grid');
    const totalEl = byId('seat-total');

    const renderTotal = () => {
      totalEl.textContent = currency(selected.size * movie.price);
    };

    grid.innerHTML = '';
    rows.forEach((r) => {
      for (let c = 1; c <= cols; c++) {
        const seatId = `${r}${c}`;
        const btn = document.createElement('button');
        btn.className = 'seat';
        btn.textContent = seatId;
        if (takenSeats.has(seatId)) {
          btn.classList.add('taken');
          btn.disabled = true;
        }
        btn.addEventListener('click', () => {
          if (selected.has(seatId)) {
            selected.delete(seatId);
            btn.classList.remove('selected');
          } else {
            selected.add(seatId);
            btn.classList.add('selected');
          }
          renderTotal();
        });
        grid.appendChild(btn);
      }
    });
    renderTotal();

    const submit = byId('seat-submit');
    submit.addEventListener('click', () => {
      if (selected.size === 0) {
        showToast('Select at least one seat', 'error');
        return;
      }
      setJson(KEYS.pending, { movieId, seats: Array.from(selected) });
      window.location.href = 'payment.html';
    });
  };

  const handlePayment = () => {
    const wrapper = byId('payment-wrap');
    if (!wrapper) return;
    const user = requireAuth();
    if (!user) return;
    const pending = getJson(KEYS.pending, null);
    if (!pending) {
      window.location.href = 'index.html';
      return;
    }
    const movie = getMovies().find((m) => m.id === pending.movieId);
    if (!movie) {
      clearPending();
      window.location.href = 'index.html';
      return;
    }

    byId('pay-movie').textContent = movie.title;
    byId('pay-seats').textContent = pending.seats.join(', ');
    byId('pay-amount').textContent = currency(pending.seats.length * movie.price);
    byId('pay-user').textContent = `${user.name} (${user.email})`;

    byId('pay-btn').addEventListener('click', () => {
      const bookings = getBookings();
      const booking = {
        id: uid('bk'),
        movieId: movie.id,
        movieTitle: movie.title,
        seats: pending.seats,
        total: pending.seats.length * movie.price,
        userEmail: user.email,
        userName: user.name,
        createdAt: new Date().toISOString(),
        status: 'confirmed',
      };
      bookings.push(booking);
      saveBookings(bookings);
      clearPending();
      showToast('Payment successful! Ticket booked.');
      setTimeout(() => (window.location.href = 'bookings.html?success=1'), 600);
    });
  };

  const renderBookings = () => {
    const list = byId('booking-list');
    if (!list) return;
    const user = requireAuth();
    if (!user) return;
    const bookings = getBookings().filter((b) => b.userEmail === user.email);
    if (!bookings.length) {
      list.innerHTML = '<div class="notice">No bookings yet. Find a movie and book your first seat!</div>';
      return;
    }
    list.innerHTML = bookings
      .map(
        (b) => `
      <div class="ticket">
        <h3>${b.movieTitle}</h3>
        <div class="meta">Seats: ${b.seats.join(', ')} • ${new Date(b.createdAt).toLocaleString()}</div>
        <div class="inline">
          <span class="chip">Status: ${b.status}</span>
          <span class="chip">Total: ${currency(b.total)}</span>
        </div>
      </div>
    `
      )
      .join('');
  };

  const handleAdmin = () => {
    const marker = byId('admin-page');
    if (!marker) return;
    const user = requireAuth({ adminOnly: true });
    if (!user) return;

    const movieForm = byId('movie-form');
    const movieList = byId('admin-movies');
    const bookingTable = byId('admin-bookings');
    const statTotal = byId('stat-total');
    const statUsers = byId('stat-users');
    const statMovies = byId('stat-movies');

    const refreshMovies = () => {
      const movies = getMovies();
      if (!movies.length) {
        movieList.innerHTML = '<div class="notice">No movies yet.</div>';
        return;
      }
      movieList.innerHTML = movies
        .map(
          (m) => `
        <div class="card">
          <span class="tag">${m.genre}</span>
          <img src="${m.poster}" alt="${m.title}">
          <h3>${m.title}</h3>
          <p class="muted">${m.description}</p>
          <div class="card-footer">
            <div class="muted">${m.duration} mins • ${currency(m.price)}</div>
            <div class="inline">
              <button class="btn secondary" data-edit="${m.id}">Edit</button>
              <button class="btn danger" data-del="${m.id}">Delete</button>
            </div>
          </div>
        </div>
      `
        )
        .join('');

      movieList.querySelectorAll('[data-del]').forEach((btn) => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-del');
          const movies = getMovies().filter((m) => m.id !== id);
          saveMovies(movies);
          refreshMovies();
          refreshStats();
        };
      });

      movieList.querySelectorAll('[data-edit]').forEach((btn) => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-edit');
          const movies = getMovies();
          const idx = movies.findIndex((m) => m.id === id);
          if (idx === -1) return;
          const m = movies[idx];
          const title = prompt('Movie title', m.title) || m.title;
          const genre = prompt('Genre', m.genre) || m.genre;
          const duration = parseInt(prompt('Duration (mins)', m.duration), 10) || m.duration;
          const price = parseInt(prompt('Base price', m.price), 10) || m.price;
          const poster = prompt('Poster URL', m.poster) || m.poster;
          const description = prompt('Short description', m.description) || m.description;
          movies[idx] = { ...m, title, genre, duration, price, poster, description };
          saveMovies(movies);
          refreshMovies();
        };
      });
    };

    const refreshStats = () => {
      const movies = getMovies();
      const users = getUsers().filter((u) => !u.isAdmin);
      const bookings = getBookings();
      if (statTotal) statTotal.textContent = bookings.length;
      if (statUsers) statUsers.textContent = users.length;
      if (statMovies) statMovies.textContent = movies.length;

      if (bookingTable) {
        if (!bookings.length) {
          bookingTable.innerHTML = '<div class="notice">No bookings yet.</div>';
          return;
        }
        bookingTable.innerHTML = `
          <table class="table">
            <thead><tr><th>User</th><th>Movie</th><th>Seats</th><th>Total</th><th>Date</th></tr></thead>
            <tbody>
              ${bookings
            .map(
              (b) =>
                `<tr>
                      <td>${b.userName} (${b.userEmail})</td>
                      <td>${b.movieTitle}</td>
                      <td>${b.seats.join(', ')}</td>
                      <td>${currency(b.total)}</td>
                      <td>${new Date(b.createdAt).toLocaleString()}</td>
                    </tr>`
            )
            .join('')}
            </tbody>
          </table>
        `;
      }

      const perMovie = movies.map((m) => ({
        title: m.title,
        count: bookings.filter((b) => b.movieId === m.id).length,
      }));
      const chartWrap = byId('movie-stats');
      if (chartWrap) {
        chartWrap.innerHTML = perMovie
          .map(
            (item) => `
          <div class="stat-card">
            <h4>${item.title}</h4>
            <div class="value">${item.count}</div>
            <div class="muted">tickets booked</div>
          </div>
        `
          )
          .join('');
      }
    };

    movieForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(movieForm).entries());
      const movies = getMovies();
      const newMovie = {
        id: uid('mv'),
        title: data.title,  
        genre: data.genre,
        duration: parseInt(data.duration, 10) || 120,
        price: parseInt(data.price, 10) || 300,
        poster: data.poster || seedMovies[0].poster,
        description: data.description || 'New movie added',
      };
      movies.push(newMovie);
      saveMovies(movies);
      movieForm.reset();
      refreshMovies();
      refreshStats();
      showToast('Movie added');
    });

    refreshMovies();
    refreshStats();
  };

  const init = () => {
    seedStorage();
    hydrateNav();
    handleRegister();
    handleLogin();
    renderMoviesHome();
    handleSeatSelection();
    handlePayment();
    renderBookings();
    handleAdmin();
  };

  document.addEventListener('DOMContentLoaded', init);
})();

