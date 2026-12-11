// The spread is a single drawing surface in CSS pixels. Frame a region of the
// engraving, then set the type in its negative space, never inside the zoom.
const shots = {
  prompt:'opening', context:'bench', caching:'edge',
  harness:'enclosure', definitions:'insert', tools:'route',
  skills:'fan', disclosure:'index', mcp:'bridge',
  compaction:'edge', permissions:'insert', sandbox:'boundary',
  delegates:'split', hooks:'bench', engineering:'still',
  curation:'fan', plans:'bench', memory:'archive',
  loops:'orbit', verification:'fork', graph:'map',
  upstream:'panorama', downstream:'panorama', factories:'circuit'
}

export function compose(spread, id) {
  const w = spread.clientWidth, h = spread.clientHeight
  const portrait = w < h * 1.14
  const form = shots[id]
  spread.dataset.form = form
  spread.classList.toggle('portrait',portrait)
  const head = spread.querySelector('.heading'), gloss = spread.querySelector('.gloss')
  const story = spread.querySelector('aside'), key = spread.querySelector('figcaption')
  const gap = Math.min(h*.027,w*.022)
  // Horizontal units are fractions of the spread. Vertical offsets in pixels
  // also accommodate a different number of lines after editing the Markdown.
  function place(node,x,y,width,align='left',anchor=0) {
    Object.assign(node.style,{
      width:`${w*width}px`, left:`${x*w}px`, top:`${y}px`, textAlign:align,
      justifyContent:align === 'left' ? 'flex-start' : 'center',
      transform:`translateY(${-anchor*100}%)`
    })
  }
  function copy(x,y,width,align='left',anchor=.5) {
    place(head,x,y,width,align)
    place(gloss,x,y,width,align)
    const space = portrait ? Math.min(11,h*.014) : gap
    const height = head.offsetHeight + space + gloss.offsetHeight
    head.style.top = `${y - anchor*height}px`
    gloss.style.top = `${y - anchor*height + head.offsetHeight + space}px`
    return height
  }
  function frame(x,y,width,height,artW=800,artH=620) {
    const scale = Math.min(w*width/artW,height/artH)
    spread.style.setProperty('--light-x',`${x*100}%`)
    spread.style.setProperty('--light-y',`${y/h*100}%`)
    return { camera:[w*x,y,scale], w,h,portrait,form }
  }

  if (portrait) {
    // Set the mobile edition like a vertical scroll of paper. Sometimes enter
    // through the illustration, sometimes through the incident or the title.
    const bottom = ['edge','fan','archive','split','map','fork'].includes(form) || id === 'downstream'
    const centred = ['opening','enclosure','split','still','orbit','circuit'].includes(form)
    const inset = form === 'enclosure' ? .105 : centred ? .025 : 0
    const margin = h*.028
    const inside = form === 'enclosure' ? .133*h : margin
    const typeH = copy(inset,bottom ? h-margin : inside,1-2*inset,centred?'center':'left',bottom?1:0)
    const storyFirst = ['edge','archive','map'].includes(form)
    const caseX = form === 'enclosure' ? .1 : 0
    const storyAt = storyFirst ? margin : h-inside - (bottom ? typeH+margin : 0)
    place(story,caseX,storyAt,1-2*caseX,'left',storyFirst ? 0 : 1)
    const top = storyFirst ? margin+story.offsetHeight : bottom ? margin/2 : inside+typeH
    const end = storyFirst ? h-margin-typeH : storyAt-story.offsetHeight
    place(key,0,0,1,'center',.5)
    const band = key.offsetHeight + margin
    const above = form === 'fan' || form === 'bridge'
    const room = end-top-band
    const artY = top+room/2+(above?band:0)
    const artH = form === 'opening' ? 850 : form === 'circuit' ? 770 : form === 'enclosure' ? 445 : 590
    const shot = frame(.5,artY,form === 'enclosure' ? 1.04 : 1.025,Math.max(96,room-8),780,artH)
    const span = shot.camera[2]*artH/2
    key.style.top = `${above ? (top+artY-span)/2 : (end+artY+span)/2}px`
    return shot
  }

  const shallow = h < 420
  const downstream = id === 'downstream'
  switch (form) {
    case 'opening':
      place(head,.02,h*.053,.31)
      place(gloss,.713,h*.067,.285)
      place(story,shallow?.655:.71,h*.952,shallow?.345:.29,'left',1)
      place(key,.005,h*.885,.30,'center',.5)
      return frame(.5,h*.5,.98,h*(shallow?.76:.88),1140,595)
    case 'enclosure':
      copy(.086,h*.386,.293)
      place(story,.086,h*.791,.293,'left',1)
      place(key,.42,h*.786,.49,'center',.5)
      return frame(.665,h*.47,.525,h*.57,575,375)
    case 'bridge':
      copy(.014,h*.06,.59,'left',0)
      place(story,.375,h*.9,.287,'left',1)
      place(key,.01,h*.935,.32,'center',.5)
      return frame(.5,h*.538,1,h*.865,1130,600)
    case 'route':
      place(head,0,h*.048,.58)
      place(gloss,.635,h*.06,.36)
      place(story,.65,h*.96,.35,'left',1)
      place(key,.04,h*.895,.30,'center',.5)
      return frame(.5,h*.515,1,h*.56,1070,455)
    case 'split':
      copy(.335,h*.452,.33,'center')
      place(story,0,h*.974,.29,'left',1)
      place(key,.71,h*.91,.29,'center',.5)
      return frame(.5,h*.452,1,h*.83,1180,580)
    case 'fan':
      copy(.01,h*.902,.312,'left',1)
      place(story,.71,h*.89,.28,'left',1)
      place(key,.3,h*.941,.4,'center',.5)
      return frame(.5,h*.44,.695,h*.77,820,590)
    case 'still':
      copy(.005,h*.4,.266)
      place(story,.748,h*.597,.252,'left',.5)
      place(key,.27,h*.925,.46,'center',.5)
      return frame(.505,h*.462,.46,h*.82)
    case 'archive':
    case 'fork': {
      // Register type to the actual paper or the gap between parallel rails.
      const shelf = form==='archive'
      const shot = frame(.5,h*.5,1,h*.93,1160,684)
      const s = shot.camera[2]
      spread.style.setProperty('--point',`${s}px`)
      copy(.5+(shelf?42:-202)*s/w,h*.5-(shelf?128:0)*s,412*s/w,'center')
      place(story,.01,h*.065,.32)
      place(key,.005,h*.90,.35,'center',.5)
      return shot
    }
    case 'map':
      copy(.005,h*.036,.356,'left',0)
      place(story,.715,h*.946,.285,'left',1)
      place(key,.008,h*.85,.3,'center',.5)
      return frame(.5,h*.54,1,h*.88,1120,615)
    case 'panorama': {
      const start = downstream ? .42 : 0
      place(head,start,h*.044,.58,downstream?'right':'left')
      place(gloss,downstream?0:.65,h*.067,.35)
      place(story,downstream?0:.7,h*.966,.3,'left',1)
      place(key,downstream?.64:0,h*.914,.36,'center',.5)
      return frame(.5,h*.55,.99,h*.58,downstream?770:690,455)
    }
    case 'orbit':
      copy(.006,h*.13,.30,'left',0)
      place(story,.008,h*.84,.28,'left',1)
      place(key,.47,h*.936,.45,'center',.5)
      return frame(.66,h*.452,.68,h*.84,862,610)
    default: {
      // At the workbench follow a detail to its edge. The field note can sit
      // above the term instead of always travelling below it.
      const right = ['edge','insert','circuit'].includes(form)
      const low = ['edge','boundary'].includes(form)
      const inset = form === 'insert'
      const x = right ? .674 : .015
      const centre = right ? .31 : .69
      const top = shallow ? .07 : inset ? .16 : .105
      const end = shallow ? .93 : inset ? .84 : .895
      copy(x,h*(low?end:top),.313,'left',low?1:0)
      place(story,x,h*(low?top:end),.303,'left',low?0:1)
      place(key,centre-.305,h*.926,.61,'center',.5)
      const height = inset ? .713 : .828
      return frame(centre,h*(inset?.48:.45),inset?.55:.633,h*height,780,form === 'circuit'?550:590)
    }
  }
}
