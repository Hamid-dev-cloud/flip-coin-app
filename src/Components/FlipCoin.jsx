import React, { useEffect, useState } from 'react'
import './FlipCoin.css'
import { Container, NumberInput,Stack, Image, Group,Button, Text, Card, Center, Title, hashStyleProps, isOptionsGroup } from '@mantine/core'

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
  const [totalRound, setTotalRound] = useState(10);
  const [currentRound, setCurrentRound] = useState(0)
  const [userScore, setUserScore] = useState({
    tails: 0,
    heads: 0
  });
  const [computerScore, setComputerScore] = useState({
    tails: 0,
    heads: 0
  })
  const gameStatus = {
    READY: 'ready',
    PLAYING: 'playing',
    FINISHED: 'finished'
  }
  const [status, setStatus] = useState(gameStatus.READY)
  const [isComputerFlipping, setIsComputerFlipping] = useState(false)
  const [animation, setAnimation] = useState(false)


  useEffect(() => {
    if(isComputerFlipping){
      flipCoin('computer')
    }
  }, [isComputerFlipping])

  const flipCoin = (player) => {

    if(player === 'user' && isFlipping) return;

    if(player === 'computer' && !isComputerFlipping) return;

    sound.currentTime = 0
    sound.play().catch((err) => console.log('Audio play failed:', err));


    setIsFlipping(true);
    setAnimation(true)

    const randomFlip = Math.random() < 0.5 ? image[0] : image[1];

    if(player === 'user'){
      if(randomFlip.name === 'Tail'){
        setUserScore((prev) => ({
          ...prev, 
          tails: prev.tails + 1
        }));
      }
      else {
        setUserScore((prev) => ({
          ...prev, 
          heads: prev.heads + 1
        }));
      }
    }
    else if(player === 'computer'){
      if(randomFlip.name === 'Tail'){
        setComputerScore((prev) => ({
          ...prev, 
          tails: prev.tails + 1
        }));
      }
      else {
        setComputerScore((prev) => ({
          ...prev, 
          heads: prev.heads + 1
        }));
      }
    }

    
    setTimeout(() => {
      setCurrentCoin(randomFlip);
      setAnimation(false)
      if(randomFlip.name === 'Head'){
        setHeadsCount(prev => prev + 1 );
      }
      else if(randomFlip.name === 'Tail'){
        setTailCount(pre => pre + 1)
      }
    }, 500);

    setTimeout(() => {
      if(player === 'user'){
        setIsComputerFlipping(true)
        setIsFlipping(true)
        
      }
      else {
        setIsComputerFlipping(false)
        setIsFlipping(false)
        setAnimation(false)
      }
      
    }, 2000);

   

  }; 

  const startGame = () => {
   if(totalRound < 1 || totalRound > 100){
    return
   }
   setComputerScore({
    tails: 0,
    heads: 0
   })
   setUserScore({
    tails: 0,
    heads: 0
   })
   setCurrentRound(0)
   setStatus(gameStatus.PLAYING);
  }

  const reset = () => {
    setCurrentCoin(image[0])
    setHeadsCount(0)
    setTailCount(0);
    setIsFlipping(false)
  }
  
  
  if (status === gameStatus.PLAYING){ 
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
          className={`coin-image ${animation ? 'flipping' : ''}`}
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
          onClick={() => flipCoin('user')}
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
    )
  };
  
  
  if (status === gameStatus.READY){

  return (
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
      <Image src={icon}  w={60}/>
      <NumberInput 
       label={'Total of rounds'}
       placeholder='enter a number'
       value={totalRound}
       onChange={setTotalRound}
       min={1}
       max={100}
      />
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
    )
  };

}
