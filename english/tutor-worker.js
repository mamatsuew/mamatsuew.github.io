// Download only after the learner requests a reply. No inference API.
let generate;
self.onmessage = async ({data}) => {
  try {
    const {pipeline, env, TextStreamer} = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1');
    env.allowLocalModels = false;
    env.backends.onnx.wasm.numThreads = 1;
    generate ??= await pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{
      device:'wasm', dtype:'q8',
      progress_callback(p) {
        if(p.status==='progress' && p.file.endsWith('.onnx') && p.total)
          postMessage({status:'Загрузка модели · '+Math.floor(100*p.loaded/p.total)+'%'});
      }
    });
    postMessage({status:'Пишу ответ…'});
    const streamer = new TextStreamer(generate.tokenizer,{
      skip_prompt:true, skip_special_tokens:true,
      callback_function:text=>postMessage({text})
    });
    await generate(data,{streamer,do_sample:false,max_new_tokens:128,repetition_penalty:1.12});
    postMessage({done:true});
  } catch(error) {
    console.error(error);
    postMessage({failed:true});
  }
};
