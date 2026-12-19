from pathlib import Path
import sys,time
base=Path(__file__).resolve().parent
sys.path.insert(0,str(base/'.runtime'))
import numpy as np,onnxruntime as ort,soundfile as sf
sr=44100
length=343980
session=None
def separate(x):
 global session
 if session is None:
  opt=ort.SessionOptions()
  opt.intra_op_num_threads=4
  session=ort.InferenceSession(str(base/'studio.onnx'),opt,providers=['CPUExecutionProvider'])
 return session.run(None,{session.get_inputs()[0].name:x[None]})[0].reshape(6,2,length)
if __name__=='__main__':
 x,r=sf.read('sleepy.ogg',start=sr*45,frames=length,dtype='float32')
 t=time.time()
 y=separate(x.T.copy())
 print(time.time()-t,y.shape,y.std(axis=(1,2)),np.std(y.sum(0)-x.T))

