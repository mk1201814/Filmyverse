import React from "react";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="bg-black sticky z-10 top-0 text-white flex justify-between items-center font-bold p-3 border-b-2 border-gray-500">
      
      {/* Logo */}
      <span className="text-red-500 text-3xl">
        Filmy<span className="text-white">Verse</span>
      </span>

      {/* Navigation */}
      <div className="flex gap-4 items-center">
        {/* Login Button */}
        <Link to="/login">
          <Button variant="outlined" className="text-white border-white" size="small">
            <span className="text-white">Login</span>
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Header;
