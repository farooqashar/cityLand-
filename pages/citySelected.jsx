import Link from 'next/link';
import Head from 'next/head';
import React, { useState, useEffect } from "react";
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import styles from './app.module.css';


export default function CitySelected(props) {
    

    // {(props.selectedData ? props.selectedData : {score_out_of_10:"null"})}

    const score = props.selectedData;

    return (
        <div>
            <Head>
                <title>Selected Category Info!</title>
            </Head>

            <Card variant="outlined">
              <CardActionArea>
                <CardContent>
                  <Typography className = {styles.cardLarge} variant="h3" component="h2" color="blue" gutterBottom>
                      <center>Information! Information! Information!</center>        
                  </Typography>

                  <Typography className = {styles.cardMain} variant="h5" component="h2" color="blue" gutterBottom>
                      <center>You will find info about <i>{props.citySelected}</i> below!</center>        
                  </Typography>

              </CardContent>
            </CardActionArea>

          <CardActions style={{justifyContent: 'center'}}>

            <Button component={Link} href="/" color="primary">Back to Home</Button>

          </CardActions>

      </Card>

            <Card variant="outlined">
              <CardContent>

              <Typography className = {styles.facts} variant="h5" component="h2" color="primary" gutterBottom>
                
                  <center><b>Overall Score Out of 10: </b>{score}</center>   
                    
                   <center>
                    </center> 

              </Typography>
            
              </CardContent>

            </Card>

        </div>
      )
  }