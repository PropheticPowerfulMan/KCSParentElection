"use client";
import {usePathname} from 'next/navigation';
import {useElectionAccess} from './election-auth';
import {useElectionLanguage} from './election-language';
import ManualButton from './ManualButton';
import './role-manual.css';
export default function RoleManual(){const path=usePathname(),access=useElectionAccess(),{lang}=useElectionLanguage();if(!access.audience)return null;return <aside className="ev-role-manual"><ManualButton app={path.startsWith('/student-government')?'student-election':'parent-election'} role={access.audience==='ADMIN'?(access.readOnly?'observer':'admin'):'voter'} language={lang}/></aside>}
