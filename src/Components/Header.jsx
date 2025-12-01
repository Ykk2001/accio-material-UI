import React from "react";
import { AppBar, Box, Toolbar, Typography,Button } from "@mui/material";
export default function Header() {
  return (
    <Box>
      <AppBar position="static">
        <Toolbar varient='dense'>
          <Typography>
            Acciojob
          </Typography>
        </Toolbar>
      </AppBar>
    </Box>

    
  );
}
