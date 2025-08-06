import { useState } from "react";
import { View, Text, Button, StyleSheet, ScrollView } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent: "center",
   
  },
  title:{
    fontSize: 24,
    fontWeight: "bold",
    margin:20,
    color: "#398fffff"
  },
  text:{
    fontSize:16,
    color:"#ff0000ff"
  },
   input:{
    borderColor:"#2693dbff",
    borderWidth:1,
    padding:10,
    margin:10,
    borderRadius:5,
    fontSize: 16
   }
});

export default function App() {

  const [valorBem, setValorBem] = useState(""); 
  const [parcelas, setParcelas] = useState(""); 
  const [juros, setJuros] = useState("");       
  const [taxasAdicionais, setTaxasAdicionais] = useState(""); 
  const [resultado, setResultado] = useState(""); 
  const calcularFinanciamento = () => {

    const c = parseFloat(valorBem);             
    const t = parseInt(parcelas);            
    const i = parseFloat(juros) / 100;          
    const taxas = parseFloat(taxasAdicionais);  

    if (isNaN(c) || isNaN(t) || isNaN(i) || isNaN(taxas)) {
      setResultado("Preencha todos os campos corretamente.");
      return;
    }
    const m = c * Math.pow((1 + i), t); 
    const p = m / t;
    const totalComTaxas = m + taxas;

    setResultado(
      `Valor do bem: R$ ${c.toFixed(2)}\n` +
      `Montante com juros: R$ ${m.toFixed(2)}\n` +
      `Parcela mensal: R$ ${p.toFixed(2)}\n` +
      `Total com taxas: R$ ${totalComTaxas.toFixed(2)}`
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simulador de Financiamento</Text>

      <TextInput
        placeholder="Valor do bem (ex: 10000)"
        style={styles.input}
        keyboardType="numeric"
        value={valorBem}
        onChangeText={setValorBem}
      />
      <TextInput
        placeholder="Número de parcelas (ex: 12)"
        style={styles.input}
        keyboardType="numeric"
        value={parcelas}
        onChangeText={setParcelas}
      />
      <TextInput
        placeholder="Taxa de juros mensal (%) (ex: 2)"
        style={styles.input}
        keyboardType="numeric"
        value={juros}
        onChangeText={setJuros}
      />
      <TextInput
        placeholder="Taxas adicionais (ex: 200)"
        style={styles.input}
        keyboardType="numeric"
        value={taxasAdicionais}
        onChangeText={setTaxasAdicionais}
      />
      <Button title="Calcular financiamento" 
      onPress={calcularFinanciamento}
       />
      <Text style={styles.text}>
        {resultado}</Text>
    </View>
  );
}
