export const ProjectList = [
  {
    slug: 'chess-lakehouse',
    name: 'Chess Lakehouse',
    summary:
      'A medallion lakehouse for the Lichess open database, with results you can query on this site.',
    icon: 'chess',
    skills:
      'PySpark, Databricks, Unity Catalog, Delta Lake, Python, SQL, pytest, GitHub Actions',
    link: 'https://github.com/aidanmathew/chess-lakehouse',
    category: 'Data Engineering',
    featured: true,
    problem:
      'Lichess publishes every rated game as a monthly file of up to 90 million games. Answer questions about openings, time controls and rating upsets across 14 years of play.',
    architecture:
      'Streams each monthly zstd dump into gzip chunks, loads them into bronze, parses and validates them into silver with a quarantine table, and builds three gold aggregate tables. The same PySpark code writes Parquet locally and Delta tables in Unity Catalog on Databricks, where a Free Edition run matched the local results exactly.',
    impact:
      'Processes 2.9 million games from 15 months in about 9 minutes on 4 cores. Data-quality checks caught a silent change in how Lichess formats game links that had collapsed 200,000 games into one. The gold tables power the SQL box on this site.',
  },

  {
    slug: 'pacemaker',
    name: 'Pacemaker',
    summary:
      'Real-time pacemaker software from a team of five. I built the Python app that programs it and shows the heart signals.',
    icon: 'heartbeat',
    skills: 'Simulink, Python, Git, pyserial, vsCode, real-time software',
    link: 'https://github.com/aidanmathew/SFWRENG-3K04',
    category: 'Embedded',
    featured: true,
    problem:
      'A doctor needs to choose how a pacemaker paces the heart, send those settings to the device safely, and see the heart signals it measures as they happen.',
    architecture:
      'The pacemaker logic runs as a Simulink model on the board. I wrote everything in Python: a Tkinter app with user logins where the doctor picks one of eight pacing modes (AOO, VOO, AAI, VVI and their rate-adaptive versions) and sets its parameters, which are packed into bytes and sent over USB serial with pyserial. The app reads the signals back from the board and plots them live with matplotlib.',
  },

  {
    slug: 'lidar-3d-mapper',
    name: 'LiDAR 3D Mapper',
    summary: 'Capture distance readings and turn them into a 3D map.',
    icon: 'cube',
    skills:
      'MSP432E401Y Microcontroller, I2C and UART communication, VL53L1X Time of Flight (ToF) Sensor, stepper motor, matplotlib, python',
    link: 'https://github.com/aidanmathew/LiDAR-3D-Mapper',
    category: 'Embedded',
    featured: true,
    problem:
      'Map a room or hallway in 3D with a low-cost kit: a microcontroller, a stepper motor and an infrared distance sensor, instead of a commercial lidar.',
    architecture:
      'A VL53L1X time-of-flight sensor mounted on a stepper motor takes 64 readings per full turn. An MSP432E401Y microcontroller reads the sensor over I2C, drives the motor, and streams the distances to a PC over UART at 115,200 bps. Python converts each reading to x, y and z with trigonometry and joins the slices into a 3D plot in matplotlib.',
    impact:
      'Moving the device 0.1 m between turns builds 10 slices, 640 points per map, with a 4 m range. I used it to reconstruct a hallway; the full write-up is in the project report in the repository.',
  },

  {
    slug: 'personal-website',
    name: 'Personal Website',
    summary: 'A React portfolio published with GitHub Pages.',
    icon: 'globe',
    skills: 'React.js, HTML, CSS, gh-pages, npm, yarn',
    link: 'https://github.com/aidanmathew/aidanmathew.github.io',
    category: 'Web',
    problem: 'A portfolio presenting my data engineering work.',
    architecture: 'Static React single-page app published with gh-pages.',
  },

  {
    slug: 'post-study-project',
    name: 'POST-study Project',
    summary: 'A Python data preparation and SVM project.',
    icon: 'brain',
    skills: 'Python, SVM, numpy, pandas, VSCode, Zenhub',
    link: 'https://github.com/McMasterAI/POST_study_Project',
    category: 'Data / ML',
    architecture:
      'Python data preparation with pandas and numpy feeding an SVM model.',
  },

  {
    slug: 'covid-counter',
    name: 'Covid Counter',
    summary: 'A Python project using CSV data and machine learning.',
    icon: 'chart',
    skills: 'Python, CSV, numpy, pandas, sk-learn, google colab',
    link: 'https://devpost.com/software/the-covid-counter',
    category: 'Data / ML',
    architecture:
      'CSV data loaded and prepared with pandas and numpy, modelled with scikit-learn in Google Colab.',
  },

  {
    slug: 'q-support',
    name: 'Q-Support',
    summary: 'A rapid-prototyped design validated with simulations.',
    icon: 'support',
    skills:
      'Rapid Prototyping, Autodesk Inventor, project planning, Simulations',
    link: 'https://mathea40.wixsite.com/1p13portfolio/p-4',
    category: 'Design',
    architecture:
      'Prototyped in Autodesk Inventor and validated with simulations.',
  },

  {
    slug: 'recycling-system',
    name: 'Recycling System',
    summary: 'A recycling system designed with Python and Inventor.',
    icon: 'recycle',
    skills: 'Python, Autodesk Inventor, Autodesk, Simulations, Excel',
    link: 'https://mathea40.wixsite.com/1p13portfolio/p-3',
    category: 'Design',
    architecture:
      'Python and Autodesk Inventor design, checked with simulations.',
  },

  {
    slug: 'remote-sensing-system',
    name: 'Remote Sensing System',
    summary: 'A Python-based physical computing project.',
    icon: 'satellite',
    skills: 'Python, Rapid Prototyping, Physical Computing, Excel',
    link: 'https://mathea40.wixsite.com/1p13portfolio/p-2',
    category: 'Design',
    architecture: 'Python-driven physical computing prototype.',
  },
]
