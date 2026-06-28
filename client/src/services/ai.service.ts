import api from "./api";


export const checkGrammar = 
async (
    content: string
) => {
  const res = 
  await api.post("/ai/grammar", {
    content,
  });
  console.log(res);

  return res.data;
};
