import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import Grid from '@mui/material/Grid';
import dishes from '../../caardData';   

export default function MultiActionAreaCard() {
  return (
    <Grid container spacing={3} sx={{ p: 3 }}>
      {dishes.map((dish) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={dish.id}>
          <Card sx={{ maxWidth: 345 }}>
            <CardActionArea>
              <CardMedia
                component="img"
                height="140"
                image={dish.image}
                alt={dish.name}
              />
              <CardContent>
                <Typography gutterBottom variant="h6" component="div">
                  {dish.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {dish.description}
                </Typography>
              </CardContent>
            </CardActionArea>
            <CardActions>
              <Button size="small" color="primary">
                Order
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
