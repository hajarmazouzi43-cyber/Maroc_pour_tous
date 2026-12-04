import React,{useState,useEffect,useRef,useMemo,useContext} from 'react';

export function buildProfile(a){const d=a.d,v=d.includes('visual'),h=d.includes('hearing'),m=d.includes('motor'),c=d.includes('cognitive'),inc=!d.length;
 return{profile_id:inc?'safe_default':d.filter(x=>x!=='none').join('+')||'standard',
  input_modes:h?['text','quick_phrases','buttons']:inc?['text','buttons']:v?['voice','buttons']:m?['buttons','voice','text']:['text','buttons'],
  output_modes:h?['text','haptic']:v?['voice','text']:['text'],
  confirmation:{mode:h||inc?'button':v?'voice':'button',timeout_sec:m||c?60:30,read_back:v&&!h},
  voice_input_enabled:!h&&!inc&&(v||m),
  action_overrides:h?{call_contact:'send_text_message',sos:'text_sos_with_location'}:{},
  ui:{font_scale:a.pr.font,high_contrast:a.pr.hc||v}}}

