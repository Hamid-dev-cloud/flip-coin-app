import React, { useState } from 'react'
import './FlipCoin.css'
import { Container, Stack, Image, Group,Button, Text, Card, Center, Title, hashStyleProps } from '@mantine/core'

const image = [
  {id: 1, name: 'Head', url: '/images/head.png'},
  {id: 2, name: 'Tail', url: '/images/tail.png'}
]
const icon = '/images/flip-coin.png'

export default function FlipCoin() {
  
  const [currentCoin , setCurrentCoin] = useState(image[0])
  const [isFlipping, setIsFlipping] = useState(false)
  const [headsCount , setHeadsCount] = useState(0);
  const [tailCount, setTailCount] = useState(0)
  



  const flipCoin = () => {

    if(isFlipping) return;

    setIsFlipping(true);

    const randomFlip = Math.random() < 0.5 ? image[0] : image[1];
    console.log(randomFlip)
    
    setTimeout(() => {
      setCurrentCoin(randomFlip);
      if(randomFlip.name === 'Head'){
        setHeadsCount(prev => prev + 1 );
      }
      else if(randomFlip.name === 'Tail'){
        setTailCount(pre => pre + 1)
      }
    }, 500);

    setTimeout(() => {
      setIsFlipping(false)
    }, 1000);

   

  }; 

  const reset = () => {
    setCurrentCoin(image[0])
    setHeadsCount(0)
    setTailCount(0);
    setIsFlipping(false)
  }
  
  return (
    <Container
     fluid
     mih={'100vh'}
     bg={'#DED6C1'}
    >
    <Stack
     align='center'
    >
     <Title 
      order={1}
      bg={'#EBE2CC'}
      py={'sm'}
      w={'80%'}
      style={{borderRadius: '5px', boxShadow: '0 5px 5px #B7B09E'}}
      align='center'
      mt={'md'}
     >Flip Coin</Title>  
     <Card 
       withBorder
       w={210}
       h={210}
       shadow='lg'

      >
       <Center
          mih={150}
        >
         <Image 
          src={currentCoin.url}
          alt={currentCoin.name}
          w={150}
          h={150}
          className={`coin-image ${isFlipping ? 'flipping' : ''}`}
          />  
       </Center>
     </Card>
       <Text>{isFlipping ? 'flipping...' : currentCoin.name}</Text>
       <Group
        justify='space-between'
        gap={80}
        mt={50}
       >
         <Button 
        onClick={flipCoin}
        disabled={isFlipping}
        bg={isFlipping ? 'gray' : '#5D866C'}
        c={'white'}
        fw={'bolder'}
        style={{cursor: isFlipping ? 'wait' : 'pointer'}}
        >Flip</Button>
        <Button
         onClick={reset}
         bg={'#AA5E7A'}
        >
         Reset
       </Button>
       
       </Group>
       
       <Group 
        justify='space-between' 
        w={'60%'}
        px={'md'}
        mt={30}
        style={{border: '1px solid #929294', borderRadius: '9px', boxShadow: '2px 4px 5px #c7c0b8'}}
        >
        <Stack 
         align='center' 
         gap={0} 
         m={10}  
         w={50} 
         ><Text size='lg' fw={'bolder'} c={'#293865'}>{headsCount}</Text><Text fw='bolder'>Head</Text></Stack>
        <Stack 
         align='center' 
         gap={0} 
         m={10}  
         w={50} 
         ><Text size='lg' fw={'bolder'} c={'#293865'}>{headsCount + tailCount}</Text><Text fw={'bolder'}>Total</Text></Stack>
         <Stack 
         align='center' 
         gap={0} 
         m={10}  
         w={50} 
         ><Text size='lg' fw={'bolder'} c={'#293865'}>{tailCount}</Text><Text fw={'bolder'}>Tails</Text></Stack>
       </Group>

    </Stack>
    </Container>
  )
}
