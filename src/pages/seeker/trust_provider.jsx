
import Avatar from "@mui/material/Avatar";
import AvatarGroup from "@mui/material/AvatarGroup";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function TotalAvatars() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 3,
        width: "100%",
        padding: { xs: "20px 16px", md: "28px 24px" },
        boxSizing: "border-box",
      }}
    >
      <Box>
        <Typography
          component="h2"
          sx={{
            color: "#060606",
            fontSize: { xs: "18px", md: "24px" },
            fontWeight: 700,
            margin: 0,
          }}
        >
          Best and trusted home service providers
        </Typography>

        <Typography
          sx={{
            color: "#eb1475",
            fontSize: "14px",
            marginTop: "6px",
          }}
        >
          Find trusted professionals for your home.
        </Typography>
      </Box>

      <AvatarGroup
        total={24}
        max={5}
        spacing="small"
        sx={{
          flexShrink: 0,
          "& .MuiAvatar-root": {
            width: { xs: 32, sm: 40 },
            height: { xs: 32, sm: 40 },
            fontSize: "14px",
            fontWeight: 600,
            
            border: "2px solid #ffffff",
          },
        }}
      >
        <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg"/>
        <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
        <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
        <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
      </AvatarGroup>
    </Box>
  );
}
