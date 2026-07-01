import React from 'react'
import { alpha, Box, Card, Grid, Typography, useTheme } from '@mui/material'
import { motion } from 'framer-motion';
import Slider from "react-slick";


type CategoryDataProps = {
  categories: any[]
  onShowCategory: (id: any) => void
}

export const CategoryData = ({ categories, onShowCategory }: CategoryDataProps) => {
      const theme = useTheme();
        const  settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
      
  return (
    <>
   
      {categories.map((cat, index) => {
  return (
    // <Grid item  xs={6} sm={6} md={3} key={cat.id}>
    //  <Slider {...settings} key={cat.id}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <Card
          onClick={() => onShowCategory(cat.id)}
          sx={{
            bgcolor: cat.bg,
            textAlign: 'center',
            cursor: 'pointer',
            '&:hover': {
              transform: 'translateY(-6px)',
              boxShadow: `0 12px 20px -3px ${alpha(theme.palette.primary.main, 0.1)}`,
              border: '1px solid',
              borderColor: 'primary.light'
            },
            border: '1px solid transparent',
            transition: 'all 0.3s ease',
            py: 4,
            px: 2
          }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 70,
              height: 70,
              borderRadius: '50%',
              bgcolor: 'background.paper',
              color: 'primary.main',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
              mb: 2
            }}
          >
            {cat.icon}
          </Box>

          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            {cat.name}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontWeight: 600 }}
          >
            {cat.count}
          </Typography>
        </Card>
      </motion.div>
    //   </Slider>
    // </Grid>
  );
})}

    </>
  )
}


