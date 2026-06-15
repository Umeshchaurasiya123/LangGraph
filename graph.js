import dotenv from "dotenv";
dotenv.config({
  path: ".env",
});

import { ChatOpenAI } from "@langchain/openai";
import {
  StateGraph,
  MessagesAnnotation,
  Annotation,
} from "@langchain/langgraph";
import { z } from "zod";

const llm = new ChatOpenAI({
  model: "gpt-4.1-mini",
  apiKey: process.env.APIkeyVenonOrg,
});

// create  the graph annotation

const graphAnnotation = Annotation.Root({
  messages: Annotation({
    reducer: (x, y) => x.concat(y), // reducer to handle state updates
    default: () => [],
  }),
});

// A graph can have multiples nodes.
// nodes is nothing but asynchonus function.
// each nodes have access of state.
// when graph runs each node have an access of states.
// each nodes read and write data to state.
// state is an object .

async function callOpenAI(state) {
  console.log(`inside callOpenAI`, state);

  return {
    messages: ["Hey i just added something to the state"],
  };
}

const workflow = new StateGraph(graphAnnotation)
  .addNode("callOpenAI", callOpenAI)
  .addEdge("__start__", "callOpenAI")
  .addEdge("callOpenAI", "__end__");

const graph = workflow.compile();

async function runGraph() {
  const updatedState = await graph.invoke({ messages: [] });
  console.log("State after graph", updatedState);
}

runGraph();
