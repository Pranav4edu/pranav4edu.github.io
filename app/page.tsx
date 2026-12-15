import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  Download,
  CodeXml as Github,
  ExternalLink as Linkedin,
  Mail,
  MapPin,
  Cpu,
  Layers,
  Radio,
} from 'lucide-react';

const resume = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/Pranav_Resume.pdf`;
const tags = (items: string[]) => (
  <ul className="tags" aria-label="Technologies">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header wrap">
        <a className="brand" href="#home" aria-label="Pranav Kumsi, home">
          <span className="monogram">
            pk<span>.</span>
          </span>
          <span className="brand-caption">
            PRANAV KUMSI
            <br />
            <span>COMPUTER ENGINEER</span>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href={resume} className="nav-resume" download>
            Resume <Download size={15} aria-hidden="true" />
          </a>
        </nav>
      </header>
      <main id="main">
        <section className="hero wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="status-dot" /> EMBEDDED SYSTEMS · GPU COMPUTING ·
              EDGE AI
            </p>
            <h1 id="hero-title">
              Close to the
              <br />
              hardware.
              <br />
              <span>
                Built for the
                <br className="mobile-break" /> real world.
              </span>
            </h1>
            <p className="hero-intro">
              I’m Pranav, a computer engineering graduate student at UT Dallas.
              I write bare-metal C, bring up custom boards, and build sensor
              systems. My research explores low-precision arithmetic for
              RISC-V GPUs.
            </p>
            <div className="hero-actions">
              <a href="#work" className="button button-lime">
                Explore my work <ArrowDownRight size={19} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/pranav4edu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                GitHub <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <p className="location">
              <MapPin size={14} aria-hidden="true" /> Dallas, Texas{' '}
              <span>·</span> Open to relocation
            </p>
          </div>
          <aside className="focus-panel" aria-label="Current research focus">
            <div className="panel-top">
              <span className="eyebrow">CURRENT FOCUS</span>
              <span className="panel-index">01 / RESEARCH</span>
            </div>
            <div
              className="stack-diagram"
              aria-label="Research workflow: C++ and Python models, reference validation, FP8 and LNS arithmetic, Vortex RISC-V architecture study"
            >
              <div className="stack-line">
                <span>01</span>
                <strong>C++ and Python models</strong>
                <span className="stack-note">SOFTWARE</span>
              </div>
              <div className="connector">
                <span />
              </div>
              <div className="stack-line">
                <span>02</span>
                <strong>Reference validation</strong>
                <Layers size={19} aria-hidden="true" />
              </div>
              <div className="connector">
                <span />
              </div>
              <div className="compute-block">
                <div className="compute-label">
                  <span>SOFTWARE ARITHMETIC</span>
                  <Cpu size={21} aria-hidden="true" />
                </div>
                <div className="compute-title">
                  FP8 <span>×</span> LNS
                </div>
                <div className="compute-foot">
                  Model. Compare. Verify.
                </div>
              </div>
              <div className="connector">
                <span />
              </div>
              <div className="stack-line stack-bottom">
                <span>03</span>
                <strong>Vortex RISC-V study</strong>
              </div>
            </div>
            <div className="focus-caption">
              <span className="status-dot" />
              <span>Exploring efficient compute for ML workloads</span>
            </div>
            <a className="focus-link" href="#vortex">
              Inside the research <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </aside>
          <div className="hero-bottom">
            <span className="eyebrow">FROM BITS TO SYSTEMS</span>
            <a href="#work" aria-label="Scroll to selected work">
              <ArrowDown size={19} aria-hidden="true" />
            </a>
            <span className="eyebrow">SELECTED WORK / 2024—2026</span>
          </div>
        </section>
        <section
          className="work-section"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow section-kicker">01 / SELECTED WORK</p>
                <h2 id="work-title">
                  Engineering, in practice<span>.</span>
                </h2>
              </div>
              <p>
                From experimental architectures{' '}
                <br />
                to systems that sense and respond.
              </p>
            </div>
            <article className="project featured-project" id="vortex">
              <div className="project-body">
                <div className="project-meta">
                  <span>GPU ARCHITECTURE</span>
                  <span className="research-status">
                    <span className="status-dot" /> IN PROGRESS
                  </span>
                </div>
                <h3>
                  Rethinking compute
                  <br />
                  with FP8 &amp; LNS.
                </h3>
                <p>
                  Studying low-precision arithmetic for the Vortex RISC-V
                  GPGPU through C++ FP8 and Python LNS8 software models.
                </p>
                {tags(['C++', 'Python', 'RISC-V', 'FP8', 'LNS8'])}
                <div className="project-detail">
                  <h4>Models and validation</h4>
                  <p>
                    Built a C++ FP8 E4M3FN model for encoding, decoding,
                    quantization, addition, and multiplication. An accumulation
                    test harness compares FP32 accumulation, periodic FP8
                    requantization, and partial-sum flushing.
                  </p>
                  <p>
                    Validated Python/NumPy LNS8 arithmetic through 393,216
                    comparisons against an independent high-precision reference.
                    Added underflow and range diagnostics, then reproduced
                    inference outputs across RHEL and macOS using frozen models
                    and checksum validation.
                  </p>
                </div>
                <p className="project-date">
                  INDEPENDENT STUDY <span>SEP 2026 — PRESENT</span>
                </p>
              </div>
              <div className="research-visual">
                <div className="visual-caption">
                  <span>ARCHITECTURE EXPLORATION</span>
                  <Cpu size={19} aria-hidden="true" />
                </div>
                <div className="architecture">
                  <div className="architecture-input">VORTEX RISC-V GPGPU</div>
                  <div className="branch-stem" />
                  <div className="architecture-paths">
                    <div>
                      <span className="path-index">PATH A</span>
                      <strong>FP8</strong>
                      <span>Software model</span>
                    </div>
                    <div>
                      <span className="path-index">PATH B</span>
                      <strong>LNS</strong>
                      <span>Python arithmetic</span>
                    </div>
                  </div>
                  <div className="branch-stem" />
                  <div className="architecture-output">
                    MODELS + VALIDATION
                  </div>
                </div>
                <div className="visual-foot">
                  <span>ACCURACY</span>
                  <span>RANGE</span>
                  <span>REPRODUCIBILITY</span>
                </div>
                <p className="visual-note">
                  Software study · architecture exploration ongoing
                </p>
              </div>
            </article>
            <div className="project-grid">
              <article className="project compact-project">
                <div className="project-visual edge-visual">
                  <div className="visual-caption">
                    <span>REAL-TIME EDGE INTELLIGENCE</span>
                    <Radio size={20} aria-hidden="true" />
                  </div>
                  <div className="edge-pipeline">
                    <div>
                      <span className="pipeline-number">01 / SENSE</span>
                      <strong>Pose + pulse</strong>
                      <span>Raspberry Pi 5 · ESP32-C3</span>
                    </div>
                    <ArrowRight size={24} aria-hidden="true" />
                    <div>
                      <span className="pipeline-number">02 / HARDWARE</span>
                      <strong>
                        40<span>mm</span>
                      </strong>
                      <span>Approximate wearable PCB diameter</span>
                    </div>
                  </div>
                  <div className="visual-foot">
                    <span>YOLOv8-POSE</span>
                    <span>MAX30102</span>
                    <span>MQTT</span>
                  </div>
                </div>
                <div className="project-body">
                  <div className="project-meta">
                    <span>EMBEDDED AI / IOT</span>
                    <span>FEB — MAY 2026</span>
                  </div>
                  <h3>
                    Fall detection.
                    <br />
                    Caregiver connection.
                  </h3>
                  <p>
                    A dual-subsystem safety project combining pose-based fall
                    detection and heart-rate monitoring with timestamped
                    caregiver alerts.
                  </p>
                  {tags(['ESP32-C3', 'C++', 'Python', 'I2C', 'MQTT', 'KiCad'])}
                  <div className="project-detail">
                    <h4>From sensor to alert</h4>
                    <p>
                      Deployed INT8-quantized YOLOv8-Pose on Raspberry Pi 5,
                      built kinematic fall-detection logic, and programmed an
                      ESP32-C3 to read a MAX30102 sensor. MQTT and SMTP connect
                      detected events to caregiver notifications.
                    </p>
                    <p>
                      Designed an approximately 40 mm circular wearable PCB in
                      KiCad, integrating the ESP32-C3, MAX30102, 3.3 V
                      regulation, battery interface, I2C routing, and RF antenna
                      keepout. My work covered component selection, schematic
                      capture, layout, assembly, soldering, and first-power-on
                      testing.
                    </p>
                  </div>
                </div>
              </article>
              <article className="project compact-project">
                <div className="project-visual matrix-visual">
                  <div className="visual-caption">
                    <span>PARALLEL COMPUTE</span>
                    <Layers size={20} aria-hidden="true" />
                  </div>
                  <div className="matrix-content">
                    <div className="matrix-tiles" aria-hidden="true">
                      {Array.from({ length: 64 }, (_, i) => (
                        <i
                          key={i}
                          className={i % 9 === 0 || i % 7 === 0 ? 'lit' : ''}
                        />
                      ))}
                    </div>
                    <div className="matrix-stat">
                      <strong>
                        2.66<span>×</span>
                      </strong>
                      <p>speedup with 8 CPU threads</p>
                      <span>vs. single-threaded implementation</span>
                    </div>
                  </div>
                  <div className="visual-foot">
                    <span>OPENMP</span>
                    <span>SIMD</span>
                    <span>AVX-512 / BF16</span>
                  </div>
                </div>
                <div className="project-body">
                  <div className="project-meta">
                    <span>SYSTEMS / PERFORMANCE</span>
                    <span>SEP — DEC 2025</span>
                  </div>
                  <h3>
                    Making every
                    <br />
                    CPU thread count.
                  </h3>
                  <p>
                    Optimized matrix-compute kernels that combine thread-level
                    parallelism and vector instructions to improve computation
                    throughput.
                  </p>
                  {tags(['C / C++', 'OpenMP', 'SIMD', 'AVX-512', 'VTune'])}
                  <div className="project-detail">
                    <h4>Under the hood</h4>
                    <p>
                      Parallelized workloads with OpenMP and vectorized
                      inner-product operations with AVX-512/BF16 instructions.
                      The multithreaded implementation achieved a measured 2.66×
                      speedup using 8 CPU threads.
                    </p>
                    <p>
                      Used Intel oneAPI and VTune to investigate thread scaling,
                      cache locality, memory behavior, and performance
                      bottlenecks.
                    </p>
                  </div>
                </div>
              </article>
            </div>
            <section
              className="bench-section"
              id="board-bring-up"
              aria-labelledby="bench-title"
            >
              <div className="additional-heading">
                <p className="eyebrow">PCB BRING-UP</p>
                <h3 id="bench-title">On the bench.</h3>
                <p>
                  Two faults I investigated while bringing up the wearable board.
                </p>
              </div>
              <div className="bench-grid">
                <article>
                  <p className="eyebrow">PROTOCOL DIAGNOSIS</p>
                  <h4>I2C address conflict</h4>
                  <p>
                    Inspected the bus with a logic analyzer, then used an I2C
                    scanner to identify two peripherals sharing the same slave
                    address.
                  </p>
                </article>
                <article>
                  <p className="eyebrow">ASSEMBLY REPAIR</p>
                  <h4>Shorted GPIO pins</h4>
                  <p>
                    Located an unintended solder bridge between two GPIO pins
                    during board bring-up and removed the bridge.
                  </p>
                </article>
              </div>
            </section>
            <section
              className="additional-work"
              aria-labelledby="additional-work-title"
            >
              <div className="additional-heading">
                <p className="eyebrow">MORE TECHNICAL PROJECTS</p>
                <h3 id="additional-work-title">
                  From flight hardware to speech signals.
                </h3>
              </div>
              <article className="project-row" id="drone">
                <span className="project-number" aria-hidden="true">
                  04
                </span>
                <div className="project-row-body">
                  <p className="project-meta">EMBEDDED SYSTEMS · JAN — MAY 2026</p>
                  <h4>Drone hardware and firmware integration</h4>
                  <p>
                    Co-developed an ESP32-based drone with a SpeedyBee F4 Mini
                    flight controller, assembling hardware and implementing
                    flight firmware to achieve stable flight. Designed the
                    system architecture and a custom 3D-printed airframe.
                  </p>
                  {tags(['ESP32', 'SpeedyBee F4 Mini', 'Firmware', '3D printing'])}
                </div>
                <div className="project-evidence">
                  <span className="eyebrow">TEAM RESEARCH</span>
                  <p>
                    Built a web application for throttle adjustment as part of
                    the integrated system.
                  </p>
                </div>
              </article>
              <article className="project-row" id="arm-processor">
                <span className="project-number" aria-hidden="true">
                  05
                </span>
                <div className="project-row-body">
                  <p className="project-meta">PROCESSOR DESIGN · SPRING 2026</p>
                  <h4>32-bit ARM-style processor</h4>
                  <p>
                    Extended a custom processor’s instruction subset in
                    SystemVerilog, covering arithmetic, logic, load/store,
                    branching, and subroutine calls. Built an assertion-based
                    testbench to check register and memory values, condition
                    flags, and control flow.
                  </p>
                  {tags([
                    'SystemVerilog',
                    'ARM-style ISA',
                    'ALU / control',
                    'VCD waveforms',
                  ])}
                </div>
                <div className="project-evidence">
                  <span className="eyebrow">VERIFICATION</span>
                  <p>
                    A 160-cycle testbench with register, memory, and flag
                    checks.
                  </p>
                </div>
              </article>
              <article className="project-row" id="biometric-evm">
                <span className="project-number" aria-hidden="true">
                  06
                </span>
                <div className="project-row-body">
                  <p className="project-meta">FPGA SYSTEMS · 2024</p>
                  <h4>Biometric voting system on FPGA</h4>
                  <p>
                    Built a voting-system prototype on PYNQ-Z2 / Zynq-7000,
                    integrating R307 fingerprint authentication over UART with
                    hardware-controlled voting states. Implemented the Idle /
                    Vote / Next / Stop state machine and verified vote capture
                    and tabulation through simulation.
                  </p>
                  {tags(['Verilog', 'PYNQ-Z2', 'Vivado', 'UART', 'FSMs'])}
                </div>
                <div className="project-evidence">
                  <span className="eyebrow">PUBLISHED RESEARCH</span>
                  <p>Co-authored in IJSRET, Volume 10, Issue 4 · 2024.</p>
                  <a
                    href="https://ijsret.com/2024/09/13/real-time-biometrics-based-smart-evm-with-fpga-implementation/"
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read the paper <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
              <article className="project-row" id="voice-activity">
                <span className="project-number" aria-hidden="true">
                  07
                </span>
                <div className="project-row-body">
                  <p className="project-meta">
                    SIGNAL PROCESSING / EXPERIMENTAL ML · 2026
                  </p>
                  <h4>One-class voice activity detection</h4>
                  <p>
                    Explored speech detection as an anomaly-detection problem,
                    training an ORVAE on speech-plus-noise Log-Mel windows.
                    Combined reconstruction metrics with a One-Class SVM, then
                    investigated temporal filtering and energy gating to
                    understand the trade-off between recall and false positives.
                  </p>
                  {tags([
                    'Python',
                    'ORVAE',
                    'One-Class SVM',
                    'Log-Mel',
                    'MSE / SAM / SSIM',
                  ])}
                </div>
                <div className="project-evidence">
                  <span className="eyebrow">EXPERIMENTAL EVALUATION</span>
                  <p>
                    7,224 test samples across 0, 5, and 10 dB SNR conditions.
                  </p>
                </div>
              </article>
            </section>
            <section
              className="exploration-section"
              aria-labelledby="exploration-title"
            >
              <div className="additional-heading">
                <p className="eyebrow">PRODUCT EXPLORATION</p>
                <h3 id="exploration-title">Start with the problem.</h3>
                <p>
                  Customer discovery, workflow research, and early product
                  concepts.
                </p>
              </div>
              <div className="exploration-grid">
                <article>
                  <p className="project-meta">DISCOVERY / CONCEPT · 2026</p>
                  <h4>AI for interior designers</h4>
                  <p>
                    Explored how room layouts, design constraints, and budgets
                    could connect to 3D visualization and real product sourcing.
                    Conversations with designers helped narrow the concept
                    around client approvals, material fidelity, and trusted
                    vendors.
                  </p>
                  {tags([
                    'Workflow research',
                    '3D generation',
                    'Designer interviews',
                  ])}
                </article>
                <article>
                  <p className="project-meta">DISCOVERY / CONCEPT · 2026</p>
                  <h4>ScrapOS</h4>
                  <p>
                    Investigated the trust problem in incoming scrap-metal
                    grading through industry conversations. Explored AI-assisted
                    quality assessment and a structured “scrap passport,” with
                    validation criteria for data access, disputed loads, and
                    real transactions.
                  </p>
                  {tags([
                    'Customer discovery',
                    'Material grading',
                    'Product definition',
                  ])}
                </article>
              </div>
            </section>
            <div className="work-footer">
              <span>More of my code lives on GitHub.</span>
              <a
                className="text-link"
                href="https://github.com/pranav4edu"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore GitHub <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
        <section
          className="experience-section wrap"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow section-kicker">02 / EXPERIENCE</p>
              <h2 id="experience-title">
                Beyond the lab<span>.</span>
              </h2>
            </div>
            <p>
              Firmware, sensors, and the details{' '}
              <br />
              that make a system work.
            </p>
          </div>
          <article className="experience-row">
            <div className="experience-date">
              <span>SEP 2024 — JUN 2025</span>
              <p>Dubai, UAE</p>
            </div>
            <div className="experience-body">
              <h3>Embedded Firmware &amp; Lighting Controls</h3>
              <p className="company">
                Advanced Lighting Technology <span>· Venture</span>
              </p>
              <p>
                Developed MCU firmware for DALI/DMX architectural façade
                lighting controls and prototyped STM32 firmware in bare-metal C.
                Integrated RE200B PIR sensors for occupancy-triggered lighting
                activation.
              </p>
              {tags(['Bare-metal C', 'STM32', 'DALI', 'DMX', 'PIR sensing'])}
            </div>
            <div className="experience-result">
              <strong>STM32</strong>
              <span>bare-metal C prototyping</span>
            </div>
          </article>
          <article className="experience-row">
            <div className="experience-date">
              <span>APR — SEP 2024</span>
              <p>Bengaluru, India</p>
            </div>
            <div className="experience-body">
              <h3>IoT Embedded Intern</h3>
              <p className="company">Posspole</p>
              <p>
                Integrated IMU, GPS, and LiDAR sensing pipelines for autonomous
                navigation, reducing end-to-end perception latency by
                approximately 20%. Diagnosed I2C and UART integration defects
                using an oscilloscope and digital multimeter, restoring reliable
                real-time sensor data flow.
              </p>
              {tags(['MPU6050', 'I2C / UART', 'GPS / NMEA', 'LiDAR'])}
              <p className="award">
                <span>↗</span> Intern of the Month · August 2024
              </p>
            </div>
            <div className="experience-result">
              <strong>
                ~20<span>%</span>
              </strong>
              <span>lower perception latency</span>
            </div>
          </article>
        </section>
        <section
          className="about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="wrap about-grid">
            <div className="about-intro">
              <p className="eyebrow section-kicker">03 / BACKGROUND</p>
              <h2 id="about-title">
                Hardware roots.
                <br />
                Systems mindset<span>.</span>
              </h2>
              <p>
                My path runs from electronics and communication engineering in
                Bengaluru to computer engineering at UT Dallas. Along the way,
                I’ve worked on lighting controls, autonomous sensing, edge AI,
                and GPU computing.
              </p>
              <p>
                I’m interested in the boundary between hardware and software:
                from schematic design and first-power-on testing to protocol
                traces, firmware behavior, and system performance.
              </p>
              <a href={resume} className="text-link" download>
                Download my resume <Download size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="education">
              <h3 className="eyebrow">EDUCATION</h3>
              <article>
                <div className="education-top">
                  <span>2025 — 2027</span>
                  <span className="gpa">3.8 GPA</span>
                </div>
                <h4>M.S. Computer Engineering</h4>
                <p>The University of Texas at Dallas</p>
                <p className="education-note">Expected May 2027</p>
                <p className="coursework">
                  Data Structures &amp; Algorithms · Embedded Systems · Wireless
                  Sensor Systems
                </p>
              </article>
              <article>
                <div className="education-top">
                  <span>2020 — 2024</span>
                  <span className="gpa">3.3 GPA</span>
                </div>
                <h4>B.E. Electronics &amp; Communication</h4>
                <p>BMS College of Engineering</p>
                <p className="education-note">Bengaluru, India</p>
              </article>
            </div>
          </div>
          <aside
            className="wrap personal-note"
            aria-labelledby="personal-title"
          >
            <h3 id="personal-title" className="eyebrow">
              OFF THE CLOCK
            </h3>
            <div>
              <p>
                I’m a singer, a shy dancer (confidence still buffering), and a
                former state-level table tennis player.
              </p>
              <p>
                I also support Tottenham Hotspur. It’s less a hobby and more an
                unpaid, lifelong internship in emotional resilience.
              </p>
            </div>
          </aside>
          <div className="wrap skills">
            <h3 className="eyebrow">MY TECHNICAL TOOLKIT</h3>
            <div className="skills-grid">
              <div>
                <h4>Languages &amp; systems</h4>
                <p>
                  C (bare-metal) · C++ · Python · Bash
                  <br />
                  SystemVerilog · Verilog
                  <br />
                  Linux · Git · GCC · GDB
                  <br />
                  GitHub Actions
                </p>
              </div>
              <div>
                <h4>GPU &amp; performance</h4>
                <p>
                  OpenCL · Vulkan · OpenMP
                  <br />
                  SIMD · AVX-512/BF16
                  <br />
                  RISC-V GPGPU · FP8/LNS
                </p>
              </div>
              <div>
                <h4>Hardware &amp; bring-up</h4>
                <p>
                  STM32 · ESP32-C3 · Raspberry Pi 5<br />
                  KiCad · Schematics · PCB layout
                  <br />
                  Assembly · Soldering · Bring-up
                  <br />
                  PYNQ-Z2 · Vivado
                </p>
              </div>
              <div>
                <h4>Interfaces &amp; bench tools</h4>
                <p>
                  SPI · I2C · UART · DALI · DMX
                  <br />
                  MQTT · TCP/IP · UDP
                  <br />
                  Oscilloscope · Logic analyzer
                  <br />
                  Digital multimeter · I2C scanner
                </p>
              </div>
            </div>
          </div>
        </section>
        <section
          className="contact-section wrap"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div>
            <p className="eyebrow section-kicker">04 / GET IN TOUCH</p>
            <h2 id="contact-title">
              Let’s build
              <br />
              something that works<span>.</span>
            </h2>
            <p>
              Embedded systems, GPU computing, or an interesting engineering
              problem.
              <br />
              I’d be glad to connect.
            </p>
          </div>
          <a
            className="contact-arrow"
            href="mailto:dal652221@utdallas.edu"
            aria-label="Email Pranav Kumsi"
          >
            <ArrowUpRight aria-hidden="true" />
          </a>
          <div className="contact-links">
            <a href="mailto:dal652221@utdallas.edu">
              <Mail size={18} aria-hidden="true" />
              dal652221@utdallas.edu
            </a>
            <a
              href="https://www.linkedin.com/in/kspranav"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={18} aria-hidden="true" />
              LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/pranav4edu"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={18} aria-hidden="true" />
              GitHub <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer wrap">
        <a className="monogram" href="#home" aria-label="Back to top">
          pk<span>.</span>
        </a>
        <span>© {new Date().getFullYear()} Pranav Kumsi</span>
        <a href="#home">
          Back to top <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </footer>
    </>
  );
}
