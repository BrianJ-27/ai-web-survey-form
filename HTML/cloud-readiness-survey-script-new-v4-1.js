var status;
var elqFormSubToken;
var tyUrl;

let questions = [
  {
    qustId: 1,
    qustText: 'How frequently do you consider AI throughout your overall business strategy?',
    qustType: '1A',
    score: 'pos',
    trait: 'Acceleration',
    traitType: 'Culture',
    inputName: 'ccaq1',
    rubric: [ 
     {heading: 'Never', description: 'We’ve never considered AI in our business strategy'},
     {heading: 'Rarely', description: 'We rarely use AI to extend personalization and customer satisfaction'},
     {heading: 'Sometimes', description: 'We sometimes use AI for data analysis and automation'},
     {heading: 'Often', description: 'We often use AI in several key areas that impact certain operations and customer experiences'},
     {heading: 'Always', description: 'We always use AI to drive major decisions across multiple departments and to shape our future product offerings'}
   ]
  },
  {
    qustId: 2,
    qustText: 'You have centralized and integrated data across different departments and systems.',
    qustType: '1A',
    score: 'pos',
    trait: 'Acceleration',
    traitType: 'Foundational',
    inputName: 'ccaq2',
    rubric: [
     { heading: 'Strongly disagree', description: 'We have unstructured data that’s fragmented, difficult to access, and lacking formal governance' },
     { heading: 'Disagree', description: 'We have data that’s accessible, integrated, and has occasional inconsistencies' },
     { heading: 'Neutral', description: 'We have data that’s integrated across departments and has occasional inconsistencies and minor issues' },
     { heading: 'Agree', description: 'We have a data-driven culture with advanced data management across departments' },
     { heading: 'Strongly agree', description: 'We have fully centralized data with seamlessly integrated systems that are consistent, secure, and well managed' }
    ]
  },
  {
    qustId: 3,
    qustText: 'How would you rate your organization’s data quality and reliability?',
    qustType: '1A',
    score: 'pos',
    trait: 'Versatility',
    traitType: 'Foundational',
    inputName: 'ccaq3',
    rubric: [
     { heading: 'Poor', description: 'We have poor data quality that\'s inaccurate, outdated, and riddled with inconsistencies'},
     { heading: 'Fair', description: 'We have some accurate and reliable data, but we still have significant issues with validity and accessibility'},
     { heading: 'Good', description: 'We have accurate data that\'s consistent, but we have occasional issues with validity and/or uniqueness' },
     { heading: 'Very Good', description: 'We have data that\'s mostly valid, consistent, and reliable despite some minor issues' },
     { heading: 'Excellent', description: 'Our data is highly accurate, timely, consistent, and doesn\'t experience significant issues' }
    ]
  },
  {
    qustId: 4,
    qustText: 'How frequently is your organization leveraging AI capabilities to enhance your employee experience and improve your business processes?',
    qustType: '1A',
    score: 'pos',
    trait: 'Transparency',
    traitType: 'Culture',
    inputName: 'ccaq4',
    rubric: [
     {heading: 'Never', description: 'We don’t use any AI capabilities in our applications'},
     {heading: 'Rarely', description: 'We rarely use AI capabilities outside of our applications'},
     {heading: 'Sometimes', description: 'We have implemented some AI capabilities across our applications and some limited departments'},
     {heading: 'Often', description: 'We have a comprehensive approach to utilize both traditional and generative AI capabilities in our applications'},
     {heading: 'Always', description: 'We fully leverage AI capabilities across our applications to enhance our employee experience and to improve our business processes'}
    ]
  },
  {
    qustId: 5,
    qustText: 'AI technology helped to improve your organization’s performance, planning, optimized working capital, and increased automation.',
    qustType: '1A',
    score: 'pos',
    trait: 'Simplicity',
    traitType: 'Foundational',
    inputName: 'ccaq5',
    rubric: [
     { heading: 'Strongly disagree', description: 'AI hasn’t impacted our performance, planning, or optimization of working capital' },
     { heading: 'Disagree', description: 'The isolated AI improvements we’ve made don’t significantly enhance our overall performance or automation' },
     { heading: 'Neutral', description: 'We have areas where AI technology contributes to performance improvement, working capital optimization, and increased automation but there’s no noticeable difference' },
     { heading: 'Agree', description: 'We actively measure these impacts and integrate AI solutions across various functions to drive efficiency and effectiveness' },
     { heading: 'Strongly agree', description: 'Our strategy is continuously refined with significant investments in AI initiatives that yield measurable results and drive competitive advantages' }
    ]
  },
  {
    qustId: 6,
    qustText: 'How would you rate your organization\'s overall AI literacy?',
    qustType: '1A',
    score: 'pos',
    trait: 'Innovation',
    traitType: 'Culture',
    inputName: 'ccaq6',
    rubric: [
     { heading: 'Novice', description: 'We have a basic understanding of AI, ML concepts, and terminology, but we haven’t incorporated AI yet' },
     { heading: 'Advance Beginner', description: 'We have a working knowledge of key aspects of our AI, ML, and data strategy practice' },
     { heading: 'Competent', description: 'We are trained with AI tools and use AI to complete our daily tasks and projects' },
     { heading: 'Proficient', description: 'We leverage AI tools and can evaluate its outcomes to meet our business needs and goals' },
     { heading: 'Expert', description: 'We are AI experts with a deep understanding of issues around data privacy, ethics, and social impacts of AI technology' }
    ]
  },
  {
    qustId: 7,
    qustText: 'How frequently is AI considered a strategic priority at the executive level?',
    qustType: '1A',
    score: 'pos',
    trait: 'Innovation',
    traitType: 'Culture',
    inputName: 'ccaq7',
    rubric: [
     { heading: 'Not a priority', description: 'AI is not a strategic priority' },
     { heading: 'Low priority', description: 'AI is rarely considered as a strategic priority' },
     { heading: 'Neutral', description: 'AI is sometimes considered as a strategic priority' },
     { heading: 'High priority', description: 'AI is often considered as a strategic priority' },
     { heading: 'Essential priority', description: 'AI is always considered as a strategic priority' }
    ]
  },
  {
    qustId: 8,
    qustText: 'How frequently are you using AI to drive innovation in your products or services?',
    qustType: '1A',
    score: 'pos',
    trait: 'Empowerment',
    traitType: 'Foundational',
    inputName: 'ccaq8',
    rubric: [
     { heading: 'Never', description: 'AI never drives innovation in our products or services' },
     { heading: 'Rarely', description: 'AI rarely drives innovation in our products and services' },
     { heading: 'Sometimes', description: 'AI sometimes drives innovation in our products and services' },
     { heading: 'Often', description: 'AI often drives innovation in our products and services' },
     { heading: 'Always', description: 'AI always drives innovation in our products and services' }
    ]
  },
  {
    qustId: 9,
    qustText: 'How important are specific KPIs for measuring your organization’s AI performance and impacts?',
    qustType: '1A',
    score: 'pos',
    trait: 'Empowerment',
    traitType: 'Culture',
    inputName: 'ccaq9',
    rubric: [
     { heading: 'Very unimportant', description: 'We don’t have any KPIs in place to measure AI impact' },
     { heading: 'Unimportant', description: 'We have identified some KPIs, including general metrics for our AI solutions' },
     { heading: 'Neutral', description: 'We have defined KPIs to measure performance, impact, and success for our AI solutions' },
     { heading: 'Important', description: 'We have dashboards or frameworks in place for our KPIs to measure various aspects for AI performance and impact' },
     { heading: 'Very important', description: 'We employ a dynamic and robust KPI system that continuously evolves to reflect changing goals and technologies' }
    ]
  }, 
  {
    qustId: 10,
    qustText: 'How do you rate your organization’s formal ethical guidelines for AI development and use?',
    qustType: '1A',
    score: 'pos',
    trait: 'Collaboration',
    traitType: 'Foundational',
    inputName: 'ccaq10',
    rubric: [
     { heading: 'Very poor', description: 'We don’t have formal ethical guidelines for AI development and use' },
     { heading: 'Poor', description: 'We have some guidelines for AI development and use but don’t have formal rules throughout the organization' },
     { heading: 'Acceptable', description: 'We’re in the process of creating formal ethical guidelines for AI development and use' },
     { heading: 'Good', description: 'We have formal ethical guidelines for AI development and use but haven’t implemented it throughout the organization' },
     { heading: 'Very good', description: 'We have formal ethical guidelines for AI development and use that are employed throughout the organization' }
    ]
  },
  {
    qustId: 11,
    qustText: 'Your organization has AI security and risk management policies in place.',
    qustType: '1A',
    score: 'pos',
    trait: 'Collaboration',
    traitType: 'Foundational',
    inputName: 'ccaq11',
    rubric: [
     { heading: 'Strongly disagree', description: 'We have no policies in place for AI security or risk management' },
     { heading: 'Disagree', description: 'We have few policies in place and the policies that we have lack clarity and detail' },
     { heading: 'Neutral', description: 'We have a policy framework that outlines essential principles for AI security and risk management' },
     { heading: 'Agree', description: 'We have a comprehensive AI security and risk management policy that’s established and covers various aspects, such as ethics, compliance, and best practices' },
     { heading: 'Strongly agree', description: 'We have an extensive and dynamic AI development and management policy that’s regularly updated to reflect industry standards and emerging technologies' }
    ]
  },
];

console.log(questions);

var orgName = (numOfemp = industryName = annualRevenue = cloudOper = 0);
var emailAddress = '';
var macroIndustry;
var countryName;

/************* code for Demo Graphics Page1  ****************/
function demoGraphicPg1(event) {
  let valid = true;
  let defIndu = $('#induName').val();
  let defMVal = $('#macroIndustry').val();
  let defMicroVal = $('#macroIndustry option:selected').attr('data-id');

  $('#set1 input, #set1 select').each(function () {
    let $this = $(this);
    if (!$this.val()) {
      $(this).addClass('reqField');
      valid = false;
    } else if (defMicroVal === 'Selectone' || defIndu === 'Selectone' || defMVal === 'Selectone') {
      $(this).addClass('reqField');
      valid = false;
    }
  });

  if (valid) {
    console.log('inside');
    $('#grPage1').attr('data-slide', 'next');
    orgName = $('#organization').val();
    numOfemp = $('#numEmps').val();
    industryName = $('#induName').val();
    macroIndustry = $('#macroIndustry option:selected').attr('data-id');
    emailAddress = $('#emailresults').val();
    console.log('first' + orgName + numOfemp + industryName + annualRevenue);
    // sessionStorage.setItem("industryName", industryName);
    // var induIndex = $("#induName option:selected").index()

    $('input[name=companyName]').val(orgName);
    $('input[name=numberOfEmployee]').val(numOfemp);
    $('input[name=industry]').val(industryName);
    $('input[name=macroIndustry]').val(macroIndustry);

    showPrevArrow();
  }
}

$('select').on('focus', function () {
  if ($(this).hasClass('reqField')) {
    $(this).removeClass('reqField');
  }
});
$('input').on('click', function () {
  if ($(this).hasClass('reqField')) {
    $(this).removeClass('reqField');
  }
});
/************* code for Demo Graphics Page2  ****************/
function demoGraphicPg2() {
  let validS = true;
  var countryName = $('#country').val();

  $('#set2 input, #set2 select').each(function () {
    let $this = $(this);
    if (!$this.val()) {
      $(this).addClass('reqField');
      validS = false;
    }
  });
  var emailAddress = $('#emailresults').val();
  if (IsEmail(emailAddress) == false) {
    validS = false;
    $('#emailresults').addClass('reqField');
  }
  if (countryName == 'KR') {
    //  console.log("inside")
    $('#korea')
      .find('input:checkbox')
      .each(function () {
        if (!this.checked) {
          validS = false;
          $(this).addClass('reqField');
        } else {
          $(this).removeClass('reqField');
        }
      });
  }
  if (countryName == 'JP') {
    $('#japan')
      .find('input:checkbox')
      .each(function () {
        if (!this.checked) {
          validS = false;
          $(this).addClass('reqField');
        } else {
          $(this).removeClass('reqField');
        }
      });
  }
  if (countryName == 'RU') {
    $('#russia')
      .find('input:checkbox')
      .each(function () {
        if (!this.checked) {
          validS = false;
          $(this).addClass('reqField');
        } else {
          $(this).removeClass('reqField');
        }
      });
  }
  if (countryName == 'TR') {
    $('#russia')
      .find('input:checkbox')
      .each(function () {
        if (!this.checked) {
          validS = false;
          $(this).addClass('reqField');
        } else {
          $(this).removeClass('reqField');
        }
      });
  }

  if (validS) {
    hidePrevArrow();
    $('#forsec').css('display', 'none');
    $('#quesform').css('display', 'block');

    // $("#quesform .carousel-control-prev"). css("opacity","0")
    var yrRoleOrg = $('#roleOrg').val();
    var yrDepName = $('#depName').val();
    var yrNumYrsOrg = $('#numYrsOrg').val();
    cloudOper = $('#cloudOper').val();
    countryName = $('#country').val();
    emailAddress = $('#emailresults').val();
    annualRevenue = $('#annualReve').val();

    $('input[name=roleOrg]').val(yrRoleOrg);
    $('input[name=depName]').val(yrDepName);
    $('input[name=numYearCmy]').val(yrNumYrsOrg);
    $('input[name=cloudProcesses]').val(cloudOper);
    $('input[name=numOfficeProcessCloud]').val(cloudOper);
    $('input[name=companyRevenue]').val(annualRevenue);
    $('input[name=emailAddress]').val(emailAddress);
    $('input[name=emailAddressF]').val(emailAddress);
    $('input[name=country]').val(countryName);
    sessionStorage.setItem('emailAddress', emailAddress);
    sessionStorage.setItem('country', countryName);
  }
}
/***Hide and show prev arrrow */
let hidePrevArrow = function () {
  $('.carousel-control-prev').hide();
};
let showPrevArrow = function () {
  $('.active.carousel-item').hasClass('first');
  // console.log('showarrow')
  $('.carousel-control-prev').show();
};
/***********Function for validate Email*************/
function IsEmail(email) {
  var regex = /^([a-zA-Z0-9_\.\-\+])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  if (!regex.test(email)) {
    return false;
  } else {
    return true;
  }
}

function generateRubricContent(index) {
 var rubricContainer = $('<div>').addClass('scoreLevel');

for (var i = 0; i < 6; i++) {
 // gets the rubric from ratings 1-5
 let rubric = questions[index].rubric[i - 1]; 
  if(rubric) {
    var rubricDiv = $('<div>').addClass('rubric-container');
    var rubricHeading = $('<div>').addClass('rubric-heading font-weight-bold').text(rubric.heading);
    var rubricDescription = $('<div>').addClass('rubric-description').text(rubric.description);

    rubricDiv.append(rubricHeading, rubricDescription);
    rubricContainer.append(rubricDiv);
  }
 }

 return rubricContainer;
}

function getQuestion() {
  $.each(questions, function (index, type) {
    let qust = questions[index].qustText;
    let radio_name = questions[index].inputName;
    let qstType = questions[index].qustType;
    let qstScore = questions[index].score;
    let qstTrait = questions[index].trait;
    let qstTraitType = questions[index].traitType;
    let score = qstScore == 'neg' ? 5 : 1;
    let scoreType = qstScore == 'neg' ? -1 : 1;

    let lastQNo = questions.length - 1;
    let firstQClass = index === 0 ? 'first' : '';
    let secQClass = index === 1 ? 'secd' : '';
    let lastQClass = index === lastQNo ? 'lastR' : '';
    // var desF = 'Strongly Disagree';
    // var desM = 'Neutral';
    // var desL = 'Strongly Agree';
    var rubricContainer = $('<div>').addClass('scoreLevel');

    var qustcontainer = $('<div>');
    qustcontainer.addClass('carousel-item prog cloud-radio fade-in ' + firstQClass + secQClass);
    var activeCls = index == 0 ? 'active' : '';
    qustcontainer.addClass(activeCls);
    var prodiv = $('<div>');
    prodiv.addClass('progress');
    prodiv.appendTo(qustcontainer);

    var proBar = $('<div>');
    proBar.addClass('progress-bar');
    $(proBar).css('width', '0%');
    proBar.attr({
      role: 'progressbar',
      'aria-valuenow': '25',
      'aria-valuemin': '0',
      'aria-valuemax': '100',
    });

    proBar.appendTo(prodiv);

    var qP = $('<p>');
    var cuQust = index + 1;
    qP.addClass('pprog');
    qP.text(cuQust + ' of 11');
    qP.appendTo(qustcontainer);
    var h4 = $('<h4>');
    h4.text(qust);
    h4.appendTo(qustcontainer);
    var p = $('<p>');
    p.addClass('para-cloud');
    p.text("Please select the number that best measures your organization's behavior.");
    p.appendTo(qustcontainer);
    if (qstType !== '2') {
      var btnGroup = $('<div>');
      btnGroup.addClass('btn-group btn-group-toggle cloudradio');
      $(btnGroup).attr('data-toggle', 'buttons');

      for (var i = 1; i < 6; i++) {
        var labels = $('<label>');
        labels.text(i);
        labels.attr('for', 'option' + i);
        labels.addClass('btn btn-secondary ' + lastQClass);

        var radioBtn = $('<input/>', {
          type: 'radio',
          id: radio_name,
          name: radio_name,
          value: score,
          'data-traits': qstTrait,
          'data-traitsType': qstTraitType,
          'data-qustNo': cuQust,
          autocomplete: 'off',
        });

        $(labels).append(radioBtn);

        labels.appendTo(btnGroup);
        score = score + scoreType;
      }

      btnGroup.appendTo(qustcontainer);
      // Call the new function and append the rubric section
var rubricSection = generateRubricContent(index);
rubricSection.appendTo(qustcontainer);
      // var thrCloM = $('<div>');
      // thrCloM.addClass('scoreLevel');
      // var qTypeF = $('<div>');
      // qTypeF.addClass('form-text text-muted thrClo');
      // qTypeF.text(desF);
      // qTypeF.appendTo(thrCloM);
      // var qTypeM = $('<div>');
      // qTypeM.addClass('form-text text-muted thrClo');
      // qTypeM.text(desM);
      // qTypeM.appendTo(thrCloM);
      // var qTypeL = $('<div>');
      // qTypeL.addClass('form-text text-muted thrClo');
      // qTypeL.text(desL);
      // qTypeL.appendTo(thrCloM);
      // thrCloM.appendTo(qustcontainer);
    } else {
      qustcontainer.removeClass('prog cloud-radio');
      qustcontainer.addClass('cloud-text');
      var btnGroupT = $('<div>');
      btnGroupT.addClass('btn-group');

      btnGroupT.appendTo(qustcontainer);

      if (index != lastQNo) {
        var nextBtn = $('<button>');
        nextBtn.addClass('btn btn-primary px-4 float-right con-btn nextTQust');
        nextBtn.text('Next');
        nextBtn.appendTo(qustcontainer);
      }
    }
    if (index == lastQNo) {
      var subDiv = $('<div>');
      subDiv.addClass('subDiv');
      var subBtn = $('<button>');
      subBtn.addClass('btn btn-primary px-4 float-right con-btn subBtn disBtn');
      subBtn.text('Submit');
      subBtn.appendTo(subDiv);
      subDiv.appendTo(qustcontainer);
    }
    $(qustcontainer).appendTo('.carousel-inner-survey');

    if ($('textarea').hasClass('lastR')) {
      $('.subBtn').removeClass('disBtn');
    }
  });

  $('.carousel').carousel({
    interval: false,
  });
}

/**********Code for textarea next arrow click****************** */
$(document).on('click', '.nextTQust', function () {
  $('#slider').carousel('next');
  showPrevArrow();
});
/**********Enable submit button****************** */
$(document).on('click', '.lastR', function () {
  $('.subBtn').removeClass('disBtn');
});
/**********Code for smooth slider and prev arrow click****************** */
$(document).on('click', '.surveySessPrv', function () {
  $('.carousel-item').removeAttr('style');
  $('.carousel-control-next').removeClass('hd');
  $('.active.carousel-item').hasClass('first') ? hidePrevArrow() : showPrevArrow();
  if ($('.secd.active').length > 0) {
    hidePrevArrow();
  }
  $('#slider').carousel('prev');
  $('.fade-in').removeClass('show');
});
$(document).on('change', '.lastR', function (event) {
  $('.lastR').addClass('lqC');
  validS = true;
});
/**********Code for smooth slider and next arrow click****************** */
$(document).on('click', '.carousel-control-next', function (event) {
  if ($('.cloud-radio.active').find('label').hasClass('active')) {
    showPrevArrow();
    $('.subDiv').parent().prev('.carousel-item').addClass('lastQust');
    if ($('.lastQust.active').length > 0) {
      $('.carousel-control-next').addClass('hd');
    }
    $('#slider').carousel('next');
  } else if ($('.cloud-text').hasClass('active')) {
    $('#slider').carousel('next');
  } else {
    $('.cloud-radio.active').find('.btn-group').addClass('errorCk');
    var errCheck = $('.cloud-radio.active').find('.always .errText');
    if (errCheck.length < 1) {
      $('.cloud-radio.active').find('.always').append("<span class='errText'>Please complete your selection</span>");
    }
  }
});
/*********** Display Macroindustry ****************/

jQuery(document).ready(function ($) {
  var src1 = getSearchParams('src1') ? getSearchParams('src1') : '';
  var programcode = getSearchParams('intcmp') ? getSearchParams('intcmp') : '';
  programcode = programcode.split(':')[0];

  var urlVal = location.href;
  var urlPara = '?' + urlVal.split('?')[1];

  if (urlPara != '?undefined') {
    tyUrl = './oracle_ai_web_survey_thankyou_page.html' + urlPara;
  } else {
    tyUrl = './oracle_ai_web_survey_thankyou_page.html';
  }

  $('input[name=src1]').val(src1);
  $('input[name=cmid]').val(programcode);

  var options = $('#macroIndustry option');

  $(document).on('change', '#induName', function (event) {
    var dataId = $(this).find(':selected').attr('data-id');
    $('#macroIndustry').append(options);
    if (dataId !== 'nMicro') {
      $('#microInd').show();
      $('#macroIndustry option').show();
      $('#macroIndustry option[value !="' + $(this).val() + '"]').remove();
    } else {
      $('#microInd').hide();

      $('#macroIndustry #selMacro').prop('selected', true);
      $('#macroIndustry #selMacro').val('noMicro');
      $('#macroIndustry #selMacro').text('Selected Industry dont have any micro industry');
      $('#macroIndustry option').not(':eq(0), :selected').hide();
    }
  });
});
/*******Code for the progressive bar width increment********** */
let progrBarWidth = 0;
$(document).on('change', '.btn-secondary input[type="radio"]', function () {
  $('.cloud-radio').find('.btn-group').removeClass('errorCk');
  $('.cloud-radio.active').find('.always').find('span').remove();
  showPrevArrow();
  $(this).attr('data-label', 'selected');
  if ($(this).parents('.btn-group').children().find('.selected').length == 0) {
    progrBarWidth = progrBarWidth + 12;
    $('.progress-bar').css('width', progrBarWidth + '%');
  }
  if (!$(this).parent().hasClass('lastR') && !$('.carousel-item').hasClass('required')) {
    $('#slider').carousel('next');
    $('.active.fade-in').addClass('show');
  }

  selRadio = $(this).text();
  $('.subDiv').parent().prev('.carousel-item').addClass('lastQust');
  if ($('.lastQust.active').length > 0) {
    $('.carousel-control-next').addClass('hd');
    $('.carousel').carousel('pause');
  }
  let selItemId = $(this).attr('id');
  console.log('setId', selItemId);
  let itemValue = $("input[type='radio'][name=" + selItemId + ']:checked').val();
  let selItemVal = Number(itemValue);
  $("input[type='hidden']input[name=" + selItemId + ']').val(selItemVal);
  $(this).addClass('selected');
});
var industryCDOVal;
var microIndustryCDOVal;
var noEmpCDOSelVal;
var noEmpSelCDOVal;
var cmyRevenueSelCDOVal;
var ofCloudProcCDOVal;
var newindustryCDOVal = [];
var newNoEmpCDOVal = [];
var newRevenueCDOVal = [];
var newofCloudProcCDOVal = [];
var newMicroInduCDOVal = [];

var industryBenchmark = 0;
var microIndustryBenchmark = 0;
var noEmpBenchmark = 0;
var revenueBenchmark = 0;
var cloudProcessBenchmark = 0;

var industryCount = 0;
var microIndustryCount = 0;
var noEmpCount = 0;
var revenueCount = 0;
var clodProcessCount = 0;

var serverEmail = '<span class=eloquaemail >Email_Address1</span>';

_elqQ.push(['elqDataLookup', escape('1bede4c9b22b4b56b5c48daf022e96df'), '<Email_Address1></Email_Address1>']);

function industryCdoVal(e) {
  industryCDOVal = e.options[e.selectedIndex].getAttribute('cdoVal');
}

function macroIndustryCdoVal(e) {
  microIndustryCDOVal = e.options[e.selectedIndex].getAttribute('cdoVal');
}

function noEmpCdoVal(e) {
  noEmpCDOSelVal = e.options[e.selectedIndex].getAttribute('cdoVal');
}

function cmyRevenueCdoVal(e) {
  cmyRevenueSelCDOVal = e.options[e.selectedIndex].getAttribute('cdoVal');
}

function ofCloudProcCdoVal(e) {
  ofCloudProcCDOVal = e.options[e.selectedIndex].getAttribute('cdoVal');
}

function SetElqContent() {
  var industrySplitCdoVal = GetElqContentPersonalizationValue(industryCDOVal + '1');
  var microIndustrySplitCdoVal = GetElqContentPersonalizationValue(microIndustryCDOVal + '1');
  var noEmpSplitCdoval = GetElqContentPersonalizationValue(noEmpCDOSelVal + '1');
  var cmyRevenueSplitCdoVal = GetElqContentPersonalizationValue(cmyRevenueSelCDOVal + '1');
  var ofCloudProSplitCdoVal = GetElqContentPersonalizationValue(ofCloudProcCDOVal + '1');
  console.log('industrySplitCdoVal', industrySplitCdoVal);
  var aryInd;

  if (status == 'Preparing for Takeoff') {
    aryInd = 0;
  } else if (status == 'Reaching for the Clouds') {
    aryInd = 1;
  } else if (status == 'Ready to Soar') {
    aryInd = 2;
  }

  industrySplitCdoVal = industrySplitCdoVal.split(',');
  microIndustrySplitCdoVal = microIndustrySplitCdoVal.split(',');
  noEmpSplitCdoval = noEmpSplitCdoval.split(',');
  cmyRevenueSplitCdoVal = cmyRevenueSplitCdoVal.split(',');
  ofCloudProSplitCdoVal = ofCloudProSplitCdoVal.split(',');

  for (var i = 0; i < 3; i++) {
    newindustryCDOVal[i] = parseInt(industrySplitCdoVal[i]);
    newMicroInduCDOVal[i] = parseInt(microIndustrySplitCdoVal[i]);
    newNoEmpCDOVal[i] = parseInt(noEmpSplitCdoval[i]);
    newRevenueCDOVal[i] = parseInt(cmyRevenueSplitCdoVal[i]);
    newofCloudProcCDOVal[i] = parseInt(ofCloudProSplitCdoVal[i]);

    industryCount = industryCount + newindustryCDOVal[i];
    microIndustryCount = microIndustryCount + newMicroInduCDOVal[i];
    noEmpCount = noEmpCount + newNoEmpCDOVal[i];
    revenueCount = revenueCount + newRevenueCDOVal[i];
    clodProcessCount = clodProcessCount + newofCloudProcCDOVal[i];

    industryBenchmark = industryBenchmark + newindustryCDOVal[i] * (i + 1);
    microIndustryBenchmark = microIndustryBenchmark + newMicroInduCDOVal[i] * (i + 1);
    noEmpBenchmark = noEmpBenchmark + newNoEmpCDOVal[i] * (i + 1);
    revenueBenchmark = revenueBenchmark + newRevenueCDOVal[i] * (i + 1);
    cloudProcessBenchmark = cloudProcessBenchmark + newofCloudProcCDOVal[i] * (i + 1);

    if (i == aryInd) {
      newindustryCDOVal[i]++;
      newMicroInduCDOVal[i]++;
      newNoEmpCDOVal[i]++;
      newRevenueCDOVal[i]++;
      newofCloudProcCDOVal[i]++;
    }
  }

  industryBenchmark = industryBenchmark / industryCount;
  microIndustryBenchmark = microIndustryBenchmark / microIndustryCount;
  noEmpBenchmark = noEmpBenchmark / noEmpCount;
  revenueBenchmark = revenueBenchmark / revenueCount;
  cloudProcessBenchmark = cloudProcessBenchmark / clodProcessCount;
  // console.log("ind"+industryBenchmark +"emp"+noEmpBenchmark +"rev" +revenueBenchmark+"clo"+ cloudProcessBenchmark )

  sessionStorage.setItem('induBenchmark', industryBenchmark);
  sessionStorage.setItem('microIndustryBenchmark', microIndustryBenchmark);
  sessionStorage.setItem('numEmpBenchmark', noEmpBenchmark);
  sessionStorage.setItem('revBenchmark', revenueBenchmark);
  sessionStorage.setItem('cloudProcsBenchmark', cloudProcessBenchmark);

  // serverEmail = "deepa.manesh@oracle.com"
  console.log('microIndustryCDOVal', microIndustryCDOVal);
  emailAddress = $('#emailresults').val();

  var elqFormSubToken = $('.elqFormSubToken').val();
  var addVal = $('#fe108257').val();
  console.log(elqFormSubToken);

  if (microIndustryCDOVal !== undefined || typeof microIndustryCDOVal != 'undefined') {
    var postURL =
      'https://go.oracle.com/e/f2?LP=131445&elqSiteID=1973398186&elqFormName=CloudReadinessSurvey_Benchmark_Calc_New&emailAddress=' +
      emailAddress +
      '&dummyemail=cloudreadiness@cdo.com&' +
      industryCDOVal +
      '=' +
      newindustryCDOVal +
      '&' +
      microIndustryCDOVal +
      '=' +
      newMicroInduCDOVal +
      '&' +
      noEmpCDOSelVal +
      '=' +
      newNoEmpCDOVal +
      '&' +
      cmyRevenueSelCDOVal +
      '=' +
      newRevenueCDOVal +
      '&' +
      ofCloudProcCDOVal +
      '=' +
      newofCloudProcCDOVal +
      '&address1=' +
      addVal +
      '&elqFormSubmissionToken=' +
      elqFormSubToken;
  } else {
    var postURL =
      'https://go.oracle.com/e/f2?LP=131445&elqSiteID=1973398186&elqFormName=CloudReadinessSurvey_Benchmark_Calc_New&emailAddress=' +
      emailAddress +
      '&dummyemail=cloudreadiness@cdo.com&' +
      industryCDOVal +
      '=' +
      newindustryCDOVal +
      '&' +
      noEmpCDOSelVal +
      '=' +
      newNoEmpCDOVal +
      '&' +
      cmyRevenueSelCDOVal +
      '=' +
      newRevenueCDOVal +
      '&' +
      ofCloudProcCDOVal +
      '=' +
      newofCloudProcCDOVal +
      '&address1=' +
      addVal +
      '&elqFormSubmissionToken=' +
      elqFormSubToken;
  }

  // alert(postURL)
  setTimeout(function () {
    $.post(postURL);
  }, 2000);

  //$.post(postURL);
}

var simpVal = (accelVal = empoVal = transVal = collaVal = innovVal = versVal = 0);
var simpTotal = (accelTotal = empoTotal = transTotal = collaTotal = innovTotal = versTotal = 0);
var simpMean = (accelMean = empoMean = transMean = collaMean = innovMean = versMean = surveyStatus = 0);
var i = 1;
var strength = 0;
var totalScore = 0;

$(document).on('click', '.subBtn', function () {
  if (!$('.lastR').hasClass('lqC')) {
    $('.lastR').parent().addClass('errorCk');
    validS = false;
  }
  if (validS) {
    var accleration = 0;
    var collaboration = 0;
    var transparency = 0;
    var simplicity = 0;
    var versalitity = 0;
    var accountability = 0;
    var empowerment = 0;
    var innovation = 0;
    var strength = 0;
    var totalScore = 0;

    for (var i = 1; i <= 10; i++) {
      if (i == 1 || i == 2) {
        accleration += parseInt($('[name="ccaq' + i + '"]:checked').val());
      } else if (i == 3) {
        versalitity += parseInt($('[name="ccaq' + i + '"]:checked').val());
      } else if (i == 4) {
        transparency += parseInt($('[name="ccaq' + i + '"]:checked').val());
      } else if (i == 5) {
        simplicity += parseInt($('[name="ccaq' + i + '"]:checked').val());
      } else if (i == 6 || i == 7) {
        innovation += parseInt($('[name="ccaq' + i + '"]:checked').val());
      } else if (i == 8 || i == 9) {
        empowerment += parseInt($('[name="ccaq' + i + '"]:checked').val());
      } else if (i == 10) {
        collaboration += parseInt($('[name="ccaq' + i + '"]:checked').val());
      }
    }

    totalScore = accleration + collaboration + transparency + simplicity + versalitity + empowerment + innovation;
    var BadgesState = [];

    if (accleration < 6) {
      BadgesState.push(0);
      $('[name=accleration]').val('NOT READY');
    } else {
      strength += 1;
      BadgesState.push(1);
      $('[name=accleration]').val('READY');
    }

    if (collaboration < 3) {
      BadgesState.push(0);
      $('[name=collaboration]').val('NOT READY');
    } else {
      BadgesState.push(1);
      strength += 1;
      $('[name=collaboration]').val('READY');
    }
    if (transparency < 3) {
      BadgesState.push(0);
      $('[name=transparency]').val('NOT READY');
    } else {
      BadgesState.push(1);
      strength += 1;
      $('[name=transparency]').val('READY');
    }
    if (simplicity < 3) {
      BadgesState.push(0);
      $('[name=simplicity]').val('NOT READY');
    } else {
      BadgesState.push(1);
      strength += 1;
      $('[name=simplicity]').val('READY');
    }
    if (versalitity < 3) {
      BadgesState.push(0);
      $('[name=versalitity]').val('NOT READY');
    } else {
      BadgesState.push(1);
      strength += 1;
      $('[name=versalitity]').val('READY');
    }
    if (empowerment < 6) {
      BadgesState.push(0);
      $('[name=empowerment]').val('NOT READY');
    } else {
      BadgesState.push(0o1);
      strength += 1;
      $('[name=empowerment]').val('READY');
    }
    if (innovation < 6) {
      BadgesState.push(0);
      $('[name=innovation]').val('NOT READY');
    } else {
      BadgesState.push(1);
      strength += 1;
      $('[name=innovation]').val('READY');
    }
    //console.log("strg"+strength);
    //console.log(BadgesState)
    $(document.setTimeout);
    if (strength <= 2) {
      status = 'Preparing for Takeoff';
    } else if (strength == 3 || strength == 4 || strength == 5) {
      status = 'Reaching for the Clouds';
    } else if (strength == 6 || strength == 7) {
      status = 'Ready to Soar';
    }

    var averagescore = totalScore / 10;
    var propensitytosoar = averagescore * 2 * 10 + '%';

    sessionStorage.setItem('cmyName', orgName);

    sessionStorage.setItem('strengthVal', strength);
    sessionStorage.setItem('statusText', status);
    sessionStorage.setItem('industryVal', industryName);
    sessionStorage.setItem('microIndustry', macroIndustry);
    sessionStorage.setItem('numbEmpVal', numOfemp);
    sessionStorage.setItem('cmyRevenueVal', annualRevenue);
    sessionStorage.setItem('cloudOperVal', cloudOper);
    sessionStorage.setItem('BadgesStateNum', BadgesState);
    sessionStorage.setItem('averagescoreVal', averagescore);
    sessionStorage.setItem('propensitytosoarVal', propensitytosoar);

    $('input[name="score"]').val(strength);
    $('input[name="averagescore"]').val(averagescore);
    $('input[name="propensitytosoar"]').val(propensitytosoar);
    $('input[name="status"]').val(status);
    setTimeout(function () {
      _elqQ.push(['elqDataLookup', escape('1bede4c9b22b4b56b5c48daf022e96df'), '<Email_Address1>cloudreadiness@cdo.com</Email_Address1>']);
      $('#form4627').submit();
    }, 1000);
    if (status !== '') {
      setTimeout(function () {
        // window.location.href = 'https://go.oracle.com/cloudreadiness-thankyoupage?elqCampaignId=201284&src1=:ow:lp:pt::::Thankyoupage&intcmp=WWSA190225P00035:ow:lp:pt::::Thankyoupage'
        location.replace(tyUrl);
      }, 5000);
      $('#overlay').fadeIn(5000);
    }
  }
});

//window.onload = handleDocumentLoad('form4627', '1973398186');

function getElqFormSubmissionToken_v2(g, c) {
  var e = new XMLHttpRequest();
  var b = document.getElementById(g);
  if (b && b.elements.namedItem('elqFormSubmissionToken')) {
    var f = b.action;
    var a = window.getHostName(f);
    a = 'https://' + a + '/e/formsubmittoken?elqSiteID=' + c;
    if (a) {
      e.onreadystatechange = function () {
        console.log('ready');
        if (e.readyState === 4) {
          if (e.status === 200) {
            elqFormSubToken = e.responseText;
            $('.elqFormSubToken').val(elqFormSubToken);
          } else {
            elqFormSubToken = '';
          }
        }
      };
      e.open('GET', a, true);
      e.send();
    } else {
      elqFormSubToken = '';
    }
  }
}

function getHostName(b) {
  if (typeof window.URL === 'function') {
    return new window.URL(b).hostname;
  } else {
    var a = b.match(/:\/\/(www[0-9]?\.)?(.[^\/:]+)/i);
    if (a !== null && a.length > 2 && typeof a[2] === 'string' && a[2].length > 0) {
      return a[2];
    } else {
      return null;
    }
  }
}

/******************* Function for read the URL value ********************/
function getSearchParams(k) {
  var p = {};
  location.search.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (s, k, v) {
    p[k] = v;
  });
  return k ? p[k] : p;
}

function handleDocumentLoad_v2(b, a) {
  getElqFormSubmissionToken_v2(b, a);
 
}

$(document).ready(function () {
  handleDocumentLoad_v2('form4627', '1973398186');
});