# Kyrgyz voice: Meta MMS-TTS "kir" (CC-BY-NC 4.0, non-commercial) run with the original VITS code. say(text) -> SR Hz float array.
import json,os,sys,types,re,torch
M=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../models');sys.path.insert(0,M+'/vits');sys.modules['monotonic_align']=types.ModuleType('monotonic_align')
torch.jit.script=lambda f:f  # removed in new torch; only an optimisation
from models import SynthesizerTrn
D=M+'/mms-kir/kir/';h=json.load(open(D+'config.json'));SR=h['data']['sampling_rate'];V=[l.rstrip('\n') for l in open(D+'vocab.txt',encoding='utf-8')];ID={k:i for i,k in enumerate(V)}
g=SynthesizerTrn(len(V),h['data']['filter_length']//2+1,h['train']['segment_size']//h['data']['hop_length'],**h['model']).eval()
g.load_state_dict(torch.load(D+'G_100000.pth',map_location='cpu',weights_only=True)['model'])
@torch.inference_mode()
def say(t,pace=1.,seed=3,noise=.6,nw=.7):
    torch.manual_seed(seed);t=re.sub(r'\s+',' ',re.sub(r'[—–.,!?:;]',' ',t.lower())).strip();miss={k for k in t if k not in ID};assert not miss,(t,miss)
    q=[ID[k] for k in t];x=[0]*(2*len(q)+1);x[1::2]=q
    return g.infer(torch.tensor([x]),torch.tensor([len(x)]),noise_scale=noise,noise_scale_w=nw,length_scale=pace)[0][0,0].numpy()
