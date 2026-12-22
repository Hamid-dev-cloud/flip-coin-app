import React, { useState } from 'react'
import './FlipCoin.css'
import { Container, Stack, Image, Group,Button, Text, Card, Center, Title, hashStyleProps, isOptionsGroup } from '@mantine/core'

const image = [
  {id: 1, name: 'Head', url: '/images/head.png'},
  {id: 2, name: 'Tail', url: '/images/tail.png'}
]
const icon = '/images/flip-coin.png';
const sound = new Audio('/sounds/voice-flip.wav');

export default function FlipCoin() {
  
  const [currentCoin , setCurrentCoin] = useState(image[0])
  const [isFlipping, setIsFlipping] = useState(false)
  const [headsCount , setHeadsCount] = useState(0);
  const [tailCount, setTailCount] = useState(0)
  const [start, setStart] = useState(false);
  



  const flipCoin = () => {

    if(isFlipping) return;

    sound.currentTime = 0
    sound.play().catch((err) => console.log('Audio play failed:', err));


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

  const startGame = () => {
    setStart(true)
  }

  const reset = () => {
    setCurrentCoin(image[0])
    setHeadsCount(0)
    setTailCount(0);
    setIsFlipping(false)
  }
  
  return (
    <>

    {
   start 
   ?    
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
      c={'#EBE2CC'}
      bg={'#131B2B'}
      py={'sm'}
      w={'90%'}
      style={{borderRadius: '5px', boxShadow: '0 5px 5px #B7B09E'}}
      align='center'
      mt={'md'}
     >
      Flip Coin</Title>  
     <Card 
       withBorder
       w={250}
       h={230}
       shadow='lg'
       mt={20}

      >
       <Center
          mih={190}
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
       <Title
        order={2}
        style={{border: '1px solid #B7B09E', borderRadius: '10px'}}
        p={'xs'}
        bg={'#CFC6B1'}
        w={170}
        align='center'
       >{isFlipping ? 'flipping...' : currentCoin.name}</Title>
       <Group
        justify='space-between'
        gap={80}
        mt={10}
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
        w={{ base: '95%', sm: '60%', md: 450 }}
        px={'md'}
        mt={10}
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
  :
  
  <Container 
   bg={'#DED6C1'}
   fluid
   h='100vh'
   pt={150}
  >
    <Card
    maw={400}
    w={'90%'}
    mx={'auto'}
    withBorder
    bg={'#5D866C'}
   >
    <Stack
      align='center'
    >
      <Title 
       c={'#DED6C1'} 
      >Flip Coin</Title>
      <Image src={icon} w={60}/>
      <Text
       c={'#ebe7de'}
       size='lg'
       fw={'bold'}
       ff={'monospace'}
      >Take Your Chance</Text>
      <Button 
       onClick={startGame}
       bg={'#DED6C1'}
       fullWidth
       c={'#AA5E7A'}
       style={{cursor: 'pointer'}}
      >Start Game</Button>
    </Stack>
   </Card>
  </Container>
  }
    
    </>
  )
}
