/** Every kind of thing a stage can hold, by the name the compositions use. */
import type { Factory } from "../stage";
import { aguaviva, baleia, cardume, coracao, cordeiro, mao, ossos, pomba, vagalumes } from "./life";
import { ampulheta, barco, brasa, coroas, espelho, estilhacos, lampada, lanternas, livro, mochila, radio, relogio, relogios, trem, vela, veu } from "./things";
import { areia, casas, cidade, cisterna, correntes, cruz, estrelas, farol, figueira, flor, flores, gotas, luz, nuvem, pedra, portas, sol, torre, vidros } from "./places";

export const ACTORS: Record<string, Factory> = {
  aguaviva, baleia, cardume, coracao, cordeiro, mao, ossos, pomba, vagalumes,
  ampulheta, barco, brasa, coroas, espelho, estilhacos, lampada, lanternas, livro, mochila, radio, relogio, relogios, trem, vela, veu,
  areia, casas, cidade, cisterna, correntes, cruz, estrelas, farol, figueira, flor, flores, gotas, luz, nuvem, pedra, portas, sol, torre, vidros,
};
