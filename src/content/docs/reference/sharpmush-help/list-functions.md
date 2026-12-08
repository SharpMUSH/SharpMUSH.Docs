---
title: "List Functions"
description: "SharpMUSH documentation for List Functions"
sidebar:
  hidden: true
---

## List Functions
  List functions take at least one list of elements and return transformed lists or one or more members of those lists. Most of these functions can take an arbitrary `<delimiter>` argument to specify what delimits list elements; if none is provided, a space is used by default.

|                 |                 |                 |                 |
|-----------------|-----------------|-----------------|-----------------|
| [AINDEX()](/reference/sharpmush-help/aindex-function/#aindex)      | [BUTLAST()](/reference/sharpmush-help/butlast-function/#butlast)     | [CAPLIST()](/reference/sharpmush-help/caplist-function/#caplist)     | [CHAIN()](/reference/sharpmush-help/chain-function/#chain)       |
| [CHOOSE()](/reference/sharpmush-help/choose-function/#choose)      | [CITER()](/reference/sharpmush-help/citer-function/#citer)       | [DELEXTRACT()](/reference/sharpmush-help/delextract-function/#delextract)  | [ELEMENTS()](/reference/sharpmush-help/elements-function/#elements)    |
| [EVERY()](/reference/sharpmush-help/e-function/#e)       | [EXTRACT()](/reference/sharpmush-help/extract-function/#extract)     | [FILTER()](/reference/sharpmush-help/filter-function/#filter)      | [FILTERBOOL()](/reference/sharpmush-help/filter-function/#filter)  |
| [FILTERQ()](/reference/sharpmush-help/filterq-function/#filterq)     | [FIRST()](/reference/sharpmush-help/first-function/#first)       | [FOLD()](/reference/sharpmush-help/fold-function/#fold)        | [GRAB()](/reference/sharpmush-help/grab-function/#grab)        |
| [GRABALL()](/reference/sharpmush-help/graball-function/#graball)     | [INDEX()](/reference/sharpmush-help/index-function/#index)       | [INF()](/reference/sharpmush-help/inf-function/#inf)         | [ITEMIZE()](/reference/sharpmush-help/itemize-function/#itemize)     |
| [ITEMS()](/reference/sharpmush-help/items-function/#items)       | [ITER()](/reference/sharpmush-help/iter-function/#iter)        | [JITER()](/reference/sharpmush-help/jiter-function/#jiter)       | [KEEPFLAGS()](/reference/sharpmush-help/keepflags-function/#keepflags-and-remflags)   |
| [KEEPTYPE()](/reference/sharpmush-help/keeptype-function/#keeptype-and-remtype)    | [LAST()](/reference/sharpmush-help/last-function/#last)        | [LCAT()](/reference/sharpmush-help/lcat-function/#lcat)        | [LDELETE()](/reference/sharpmush-help/ldelete-function/#ldelete)     |
| [LEDIT()](/reference/sharpmush-help/ledit-function/#ledit)       | [LINSERT()](/reference/sharpmush-help/insert-function/#insert)     | [LISTDIFF()](/reference/sharpmush-help/listdiff-function/#listdiff)    | [LISTINTER()](/reference/sharpmush-help/listdiff-function/#listdiff)   |
| [LISTSET()](/reference/sharpmush-help/listset-function/#listset)     | [LISTUNION()](/reference/sharpmush-help/listdiff-function/#listdiff)   | [LOCKFILTER()](/reference/sharpmush-help/lockfilter-function/#lockfilter)  | [LREPLACE()](/reference/sharpmush-help/lreplace-function/#lreplace)    |
| [LREST()](/reference/sharpmush-help/butlast-function/#butlast)       | [MAP()](/reference/sharpmush-help/map-function/#map)         | [MATCH()](/reference/sharpmush-help/element-function/#element)       | [MATCHALL()](/reference/sharpmush-help/element-function/#element)    |
| [MEMBER()](/reference/sharpmush-help/member-function/#member)      | [MIX()](/reference/sharpmush-help/mix-function/#mix)         | [MUNGE()](/reference/sharpmush-help/munge-function/#munge)       | [NAMEGRAB()](/reference/sharpmush-help/namegrab-function/#namegrab)    |
| [NAMEGRABALL()](/reference/sharpmush-help/namegrab-function/#namegrab) | [NSITER()](/reference/sharpmush-help/nsiter-function/#nsiter)      | [NUMMEMBER()](/reference/sharpmush-help/nummember-function/#nummember)   | [RANDEXTRACT()](/reference/sharpmush-help/randextract-function/#randextract) |
| [RANDWORD()](/reference/sharpmush-help/randword-function/#randword)    | [REMFLAGS()](/reference/sharpmush-help/keepflags-function/#keepflags-and-remflags)    | [REMOVE()](/reference/sharpmush-help/remove-function/#remove)      | [REMTYPE()](/reference/sharpmush-help/keeptype-function/#keeptype-and-remtype)     |
| [REST()](/reference/sharpmush-help/rest-function/#rest)        | [REVWORDS()](/reference/sharpmush-help/revwords-function/#revwords)    | [SETDIFF()](/reference/sharpmush-help/setdiff-function/#setdiff)     | [SETINTER()](/reference/sharpmush-help/setinter-function/#setinter)    |
| [SETSYMDIFF()](/reference/sharpmush-help/setsymdiff-function/#setsymdiff)  | [SETUNION()](/reference/sharpmush-help/setunion-function/#setunion)    | [SHUFFLE()](/reference/sharpmush-help/shuffle-function/#shuffle)     | [SOME()](/reference/sharpmush-help/e-function/#e)        |
| [SORT()](/reference/sharpmush-help/sort-function/#sort)        | [SORTBY()](/reference/sharpmush-help/sortby-function/#sortby)      | [SORTKEY()](/reference/sharpmush-help/sortkey-function/#sortkey)     | [SPLICE()](/reference/sharpmush-help/splice-function/#splice)      |
| [STEP()](/reference/sharpmush-help/step-function/#step)        | [STEPARGS()](/reference/sharpmush-help/stepargs-function/#stepargs)    | [TABLE()](/reference/sharpmush-help/table-function/#table)       | [TOTMEMBER()](/reference/sharpmush-help/totmember-function/#totmember)   |
| [UNIQUE()](/reference/sharpmush-help/unique-function/#unique)      | [WHILE()](/reference/sharpmush-help/while-function/#while)       | [WORDPOS()](/reference/sharpmush-help/wordpos-function/#wordpos)     | [WORDS()](/reference/sharpmush-help/words-function/#words)       |
| [WRAPCOLUMNS()](/reference/sharpmush-help/wrapcolumns-function/#wrapcolumns) |                 |                 |                 |

  For trees and graphs, see [GRAPH FUNCTIONS](/reference/sharpmush-help/graph-functions/#graph-functions): [GRAPH_REACH()](/reference/sharpmush-help/graph-reach-function/#graph_reach), [GRAPH_PATH()](/reference/sharpmush-help/graph-path-function/#graph_path), [GRAPH_FOLD()](/reference/sharpmush-help/graph-fold-function/#graph_fold) and [GRAPH_COMPONENTS()](/reference/sharpmush-help/graph-components-function/#graph_components).

<nav class="help-see-also help-see-also-names" aria-label="See also">
<span class="help-see-also-label">See Also</span>

- [LISTS](/reference/sharpmush-help/lists/#lists)

</nav>

