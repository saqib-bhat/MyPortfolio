import React from "react";

function Footer() {
  return (
    <footer className="bg-paper border-t border-line py-10">
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-1">
          <h3 className="font-medium text-ink">Saqib Rashid Bhat</h3>
          <p className="text-ink/50 text-sm">
            Software Engineer • Machine Learning Engineer
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
