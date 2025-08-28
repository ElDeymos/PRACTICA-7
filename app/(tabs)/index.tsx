import React, { useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function App() {
  const [titulo, setTitulo] = useState("");
  const [costo, setCosto] = useState("");
  const [gastos, setGastos] = useState([]);
  const [total, setTotal] = useState(0);

  const agregarGasto = () => {
    if (!titulo || !costo) return;

    const nuevoGasto = {
      id: Date.now().toString(),
      titulo,
      costo: parseFloat(costo),
      pagado: false,
    };

    setGastos([...gastos, nuevoGasto]);
    setTotal(total + nuevoGasto.costo);
    setTitulo("");
    setCosto("");
  };

  const marcarPagado = (id) => {
    const gastosActualizados = gastos.map((g) =>
      g.id === id ? { ...g, pagado: true } : g
    );
    const gastoPagado = gastos.find((g) => g.id === id);

    if (gastoPagado && !gastoPagado.pagado) {
      setTotal(total - gastoPagado.costo);
    }

    setGastos(gastosActualizados);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>App De Control de Gastos</Text>

      <TextInput
        style={styles.input}
        placeholder="Titulo del gasto (Ej: Café de Starbucks)"
        value={titulo}
        onChangeText={setTitulo}
      />
      <TextInput
        style={styles.input}
        placeholder="Costo"
        value={costo}
        onChangeText={setCosto}
        keyboardType="numeric"
      />

      <Button title="Agregar gasto" onPress={agregarGasto} />

      <FlatList
        data={gastos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.gasto}>
            <Text
              style={[
                styles.textoGasto,
                item.pagado && { textDecorationLine: "line-through", color: "gray" },
              ]}
            >
              {item.titulo} - ${item.costo}
            </Text>
            {!item.pagado && (
              <TouchableOpacity
                style={styles.botonPagado}
                onPress={() => marcarPagado(item.id)}
              >
                <Text style={styles.textoBoton}>Pagado</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />

      <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: "#f9f9f9",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  gasto: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#e6f7ff",
    padding: 10,
    marginVertical: 5,
    borderRadius: 8,
  },
  textoGasto: {
    fontSize: 16,
  },
  botonPagado: {
    backgroundColor: "#4CAF50",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  textoBoton: {
    color: "#fff",
    fontWeight: "bold",
  },
  total: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
  },
});
