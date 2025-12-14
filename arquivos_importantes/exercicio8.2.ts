
import readline from 'readline';


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


const cores: string[] = [];


function solicitarCores(indice: number): void {
  if (indice < 5) {
    rl.question(`Digite a ${indice + 1}ª cor: `, (cor: string) => {
     
      cores.push(cor.trim());
      
     
      solicitarCores(indice + 1);
    });
  } else {
    
    console.log('\n=== CORES INSERIDAS (ORDEM ORIGINAL) ===');
    exibirCores(cores);
    
    
    const coresOrdenadas: string[] = [...cores].sort();
    
    console.log('\n=== CORES ORDENADAS ALFABETICAMENTE ===');
    exibirCores(coresOrdenadas);
    
   
    rl.close();
  }
}


function exibirCores(arrayCores: string[]): void {
  arrayCores.forEach((cor: string, index: number) => {
    console.log(`${index + 1}. ${cor}`);
  });
}


function main(): void {
  console.log('=== SISTEMA DE CADASTRO DE CORES ===');
  console.log('Digite 5 cores diferentes:\n');
  
  
  solicitarCores(0);
}


main();