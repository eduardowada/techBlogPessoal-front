import React, { useState } from "react";
import { AppBar, Tab, Tabs, Typography } from "@material-ui/core";
import { Box } from "@mui/material";
import { TabContext, TabPanel } from "@material-ui/lab";
import ListaPostagem from "../listapostagem/ListaPostagem";
import "./TabPostagem.css";

function TabPostagem() {
  const [value, setValue] = useState("1");
  function handleChange(event: React.ChangeEvent<{}>, newValue: string) {
    setValue(newValue);
  }
  return (
    <>
      <TabContext value={value}>
        <AppBar position="static" className="tabAppBar">
          <Tabs centered indicatorColor="secondary" onChange={handleChange}>
            <Tab
              label="Todas as postagens"
              value="1"
              className="tabLabelLaranja"
            />
            <Tab label="Sobre-nós" value="2" className="tabLabelLaranja" />
          </Tabs>
        </AppBar>
        <TabPanel value="1">
          <Box display="flex" flexWrap="wrap" justifyContent="center">
            <ListaPostagem />
          </Box>
        </TabPanel>
        <TabPanel value="2">
          <Typography
            variant="h5"
            gutterBottom
            color="textPrimary"
            component="h5"
            align="center"
            className="titulo"
          >
            Sobre-nós
          </Typography>
          <Typography
            variant="body1"
            gutterBottom
            color="textPrimary"
            align="justify"
          >
            O BlogTech é uma comunidade open-source criada por apaixonados por
            tecnologia que acreditam no poder do conhecimento compartilhado.
            Nosso objetivo é construir um espaço colaborativo onde
            profissionais, estudantes e entusiastas de TI possam aprender,
            trocar experiências e acompanhar as novidades do setor.<br></br>
            <br></br>Aqui, qualquer membro da comunidade pode contribuir com
            conteúdos relevantes, como dicas práticas, notícias do mundo da
            tecnologia, tutoriais, opiniões e bate-papos sobre tendências do
            universo de TI. Acreditamos que a tecnologia evolui mais rápido
            quando o conhecimento é aberto, acessível e construído de forma
            coletiva.<br></br>
            <br></br>Mais do que um blog, o BlogTech é um ponto de encontro para
            pessoas curiosas, que gostam de explorar novas ferramentas, discutir
            ideias e crescer junto com a comunidade tecnológica.<br></br>
            <br></br>Nosso compromisso é promover um ambiente aberto,
            colaborativo e inclusivo, onde diferentes perspectivas ajudam a
            enriquecer as discussões e impulsionar a inovação.<br></br>
            <br></br>Seja você iniciante ou profissional experiente, o BlogTech
            é um espaço para aprender, compartilhar e evoluir no mundo da
            tecnologia.
          </Typography>
        </TabPanel>
      </TabContext>
    </>
  );
}
export default TabPostagem;
