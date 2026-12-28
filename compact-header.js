import {EditorActions} from './editor-history.js';
import {HOME_URL,showShortcuts} from './enhancements.js?v=20261228-participle';
export function CompactHeader({React,history,dark,onTheme,toolsHidden,onToggleTools}) {
  const h=React.createElement;
  return h('header',{className:'compact-header'},
    h('h1',null,h('a',{href:HOME_URL,className:'qa-home-link',title:'Back to the Qualis Artifex homepage'},'← Qualis Artifex')),
    h(EditorActions,{React,history,compact:true}),
    h('button',{type:'button',className:`qa-tools-toggle ${toolsHidden?'is-hidden':''}`,onClick:onToggleTools,'aria-pressed':!toolsHidden,title:toolsHidden?'Show the toolbar [T]':'Hide the toolbar for more reading space [T]'},toolsHidden?'Show tools ▾':'Hide tools ▴'),
    h('div',{className:'compact-utilities'},
      h('details',{className:'compact-help'},
        h('summary',{'aria-label':'Help',title:'Help and keyboard shortcuts'},'?'),
        h('div',{className:'compact-help-panel'},
          h('strong',null,'Annotating Latin'),
          h('p',null,'Drag one word onto another to connect them. Select a word to highlight it or add a note.'),
          h('p',null,'Undo: Ctrl/Cmd + Z'),h('p',null,'Redo: Ctrl/Cmd + Shift + Z'),
          h('p',null,'Reading View: Option/Alt + Shift + R'),
          h('p',null,'Reading View hides annotations without deleting them. Your work autosaves in this browser.'),
          h('button',{type:'button',className:'qa-btn',style:{marginTop:10},onClick:showShortcuts},'All keyboard shortcuts (?)')
        )),
      h('button',{type:'button',onClick:onTheme,title:dark?'Switch to Light Mode':'Switch to Dark Mode','aria-label':dark?'Switch to Light Mode':'Switch to Dark Mode'},dark?'☀':'☾')
    )
  );
}
