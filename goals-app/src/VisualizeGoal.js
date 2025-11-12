import React from 'react';

const mockImages = [
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCv12oXY4O44p8_eGfvRrD3zQTnqYQH38K488-9KmdKs-3mjyRyvfAkHXpdQifZMgbox4oFxR5fRDuKBAT1h9Nl2gjDfAOAtmaYpDCl8zWdh4L398CB5CMQAnolEm2lE7kw9G-OnJNJB-qOx_J60byjZAYn9JWRmayp-j-HoDABbFxCuv67dBThTR01r-KhCUcCmNG2uInF7uEXcYKGrMJVSkx_KWlWzNXVqJo_BLYgnVPw3EOkf-mBQTJhvzLmf70oK5YVd_Ls0Wlp',
    alt: 'Modern suburban house at dusk',
    label: 'Home',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLaOT84WI5TgHqfZ9XS0K7Ni7Sdq0lKgH8cz02WXBix5q2danQZUif2WfT7cWfKJGnTH62z123OPILMTf79EPP5SW679CPfphYajduA2pW7q2mXSGem2hftklEZ1fNqA71hnC3Kp8dyvJgl4mt6VbMmiblmcCqU4D0_kzgbMvHqJlXhb_fFCwcPzrTpljYynmUWuse3M16CTpbyjP0y3w62vMX5nvg6VfNqm2Lddjd7C39ovO0rYOBq6V3IXc7xjYm3V4TemSCPEeC',
    alt: 'Yellow sports car on a road',
    label: 'Car',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYgURstsLOfqpAwjiT0roY_qPbDNs8LwVOOtX-YVyKQK83geqeceY1ZS5oKm6JiEssvK1tnLR0rGyrckcvBcDFLVSVck8ksDmLrsTbUqI6CvubML2aeBI4WFJovXiN6a87aW0c1lkHEfKEWin8CC7c1Ld0-3C_wXYwdtvcTDYcjAADwGJBoVlmhBcRsFgEzNqj3iEQLTJL51E1Yiu1MkfzoNo9BZYNCVHfOmadoae6-XXQ4cmwEH1qZz51oqJvGawPUS4F1BPeUYMF',
    alt: 'Students in graduation caps tossing them in the air',
    label: 'Education',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQ0mnJJjGNRp0zPH2wK617qS2-vBSD08QurvMj_8mVWMgKNSQHaStgdqqBFbIxucmANrmJzzDUvrUER5jBPn1vLfEBPAiXE4k5w9l2WutNq-szrwEUbmbxChtzSlipz5wYS7pIyykYbrQpDlpOFLzBxpjm58jlLsI9DnBw2O4CAWKk4PXBoUI-9vdgRAj2ocK54iJrDCWrtcpCBnHPInEKLQLkoEcW_ex83d5py4RCb7kc8I-uN433gsvCPwNdQolSgu8PcKaSRUWO',
    alt: 'Woman standing on a rock overlooking a tropical beach',
    label: 'Travel',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAn3ES4tO3AEcUE-qffa_BpJ7eRLsD26qgd9L7gYlieG8fPDmM0jGgz9mTDa1IPvCGNQykm_xplog_a3blMn6yEWmkYGqajTsZVLWZi7tdgMdSgkAgBYF2QGd8hZ9BrHW_wUnsZO5GtSSICFwZECDYKxyxGS-48Si2016abtMzoP-M479E_X4YBtFHP23xziDodl78Z7x94daMa2jL_RgT4wg-UvfFxFgg7OkOGdK9slg4NjSkpIvCVjjEq2q-S7X-eYry9HSqoYSSn',
    alt: 'A collection of modern tech gadgets on a desk',
    label: 'Tech',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCu3YDVZLFXEKBH8RnVVMon7lybjavnDGQk3-Mf2cUJuG3L64YJ9VR-3BjTDGEiXTFYUZWMfh4GrwHUBTxtcPOBy1VoeeXDCuSnXyfPqYnMpFzURxyoJ0JGlpjFNFMtgi9TSE0hPVUpXbcZVubWTu3-NmVTPYGrWH54N_boj9dhCwOYkOQ8pxKS19wLpTkzBqjiBBpJ9_oNWzjWAu_HvtNvgf1V7IPY0K2ToVewnPchKD3LFOJzISQJG6p7LSbkyOWi2gK67sfWBn3Z',
    alt: 'A bride and groom holding hands',
    label: 'Wedding',
  },
];

const VisualizeGoal = ({ onBack, onComplete }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display">
      {/* Top App Bar */}
      <header className="flex items-center p-4 pb-2 bg-background-light dark:bg-background-dark sticky top-0 z-10">
        <button
          onClick={onBack}
          className="text-slate-800 dark:text-white flex size-12 shrink-0 items-center justify-center"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Visualize Your Goal
        </h1>
        <div className="size-12 shrink-0"></div> {/* Spacer */}
      </header>
      <main className="flex-1 px-4 pt-4">
        {/* Body Text */}
        <p className="text-slate-600 dark:text-slate-300 text-base font-normal leading-normal pb-6 text-center">
          A picture helps you stay motivated. Choose one that represents your
          dream.
        </p>
        {/* Upload Photo Button */}
        <div className="py-3">
          <button className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-primary text-background-dark gap-3 text-base font-bold leading-normal tracking-[0.015em]">
            <span className="material-symbols-outlined">upload</span>
            <span className="truncate">Upload a Photo</span>
          </button>
        </div>
        <div className="flex items-center justify-center py-4">
          <div className="h-px flex-1 bg-slate-300 dark:bg-slate-700"></div>
          <span className="px-4 text-sm text-slate-500 dark:text-slate-400">
            OR
          </span>
          <div className="h-px flex-1 bg-slate-300 dark:bg-slate-700"></div>
        </div>
        {/* Choose from Gallery Button */}
        <div className="py-3">
          <button className="flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-primary/20 dark:bg-[#28392e] text-primary dark:text-white gap-3 text-base font-bold leading-normal tracking-[0.015em]">
            <span className="material-symbols-outlined">photo_library</span>
            <span className="truncate">Choose from Gallery</span>
          </button>
        </div>
        {/* Search Bar */}
        <div className="py-3 mt-4">
          <label className="flex flex-col min-w-40 h-14 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-xl h-full">
              <div className="text-slate-500 dark:text-[#9db9a6] flex border-none bg-slate-200 dark:bg-[#28392e] items-center justify-center pl-4 rounded-l-xl border-r-0">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-xl text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border-none bg-slate-200 dark:bg-[#28392e] focus:border-none h-full placeholder:text-slate-500 dark:placeholder:text-[#9db9a6] px-4 text-base font-normal leading-normal"
                placeholder="Search for 'new car'"
                value=""
              />
            </div>
          </label>
        </div>
        {/* Image Gallery Grid */}
        <div className="grid grid-cols-2 gap-4 pt-4 pb-6">
          {mockImages.map((image) => (
            <div
              key={image.alt}
              className="aspect-square relative group overflow-hidden rounded-xl"
              onClick={onComplete}
            >
              <img
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                src={image.src}
                alt={image.alt}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <span className="absolute bottom-3 left-3 text-white font-bold text-sm">
                {image.label}
              </span>
            </div>
          ))}
        </div>
      </main>
      <footer className="fixed bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-background-light to-transparent p-4 pb-6 dark:from-background-dark">
        <button
          className="flex h-14 w-full items-center justify-center rounded-full bg-primary text-base font-bold text-white transition-colors hover:bg-primary/90"
          onClick={onComplete}
        >
          Finish
        </button>
      </footer>
    </div>
  );
};

export default VisualizeGoal;
