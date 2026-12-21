const words = ['hello', 'world',, 'good']

for (let i = 0; i < words.length; i++) {
  const element = words[i];
  if (!element === 'search') {
    console.log(-1);
    continue;
  } else if (element === 'search') {
   console.log(words.length-1);
    
  }
}
